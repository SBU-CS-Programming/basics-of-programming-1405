// Node-only adapter: local PDF files never enter public/ or a production build.
import { readFile, mkdir, copyFile, readdir } from 'node:fs/promises'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import type { Plugin } from 'vite'
import { courseAssetLink, courseSessions, materialTypes, type PdfMaterial } from './course'

export function localPdfFiles() {
  const files = courseSessions.flatMap(session => materialTypes.flatMap(type => {
    const value = session.materials[type.key]
    return type.format === 'pdf' && value ? Object.values(value as PdfMaterial).map(asset => asset.file) : []
  }))
  if (files.some(file => !/^[a-z0-9][a-z0-9.-]*\.pdf$/.test(file)) || new Set(files).size !== files.length) {
    throw new Error('Local PDF metadata must contain unique PDF basenames without directory paths.')
  }
  return files
}
// Resolve actual local availability at server/build startup; never expose filesystem paths.
export function availableLocalPdfFiles(root = process.cwd()) {
  return localPdfFiles().filter(file => {
    try {
      const bytes = readFileSync(join(root, '.vitepress/local-materials', file))
      return bytes.subarray(0, 5).toString() === '%PDF-' && bytes.subarray(-1024).toString().includes('%%EOF')
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === 'ENOENT') return false
      throw error
    }
  })
}
export function localPdfPlugin(): Plugin {
  return {
    name: 'course-local-pdfs',
    configureServer(server) {
      const files = new Map(availableLocalPdfFiles(server.config.root).map(file => [courseAssetLink(`/materials/experimental/${file}`), file]))
      server.middlewares.use(async (req, res, next) => {
        const file = files.get(req.url?.split('?')[0] || '')
        if (!file || !['GET', 'HEAD'].includes(req.method || '')) return next()
        try {
          const bytes = await readFile(join(server.config.root, '.vitepress/local-materials', file))
          res.setHeader('Content-Type', 'application/pdf')
          res.setHeader('Content-Length', bytes.length)
          res.setHeader('Cache-Control', 'no-cache')
          res.end(req.method === 'HEAD' ? undefined : bytes)
        } catch {
          res.statusCode = 404
          res.end('Local sample PDF is missing. Check .vitepress/local-materials and the contributor guide.')
        }
      })
    }
  }
}
async function publicPdfs(directory: string): Promise<string[]> {
  const entries = await readdir(directory, { withFileTypes: true }).catch(error => {
    if (error.code === 'ENOENT') return []
    throw error
  })
  const paths = await Promise.all(entries.map(entry => entry.isDirectory() ? publicPdfs(join(directory, entry.name)) : Promise.resolve(/\.pdf$/i.test(entry.name) ? [join(directory, entry.name)] : [])))
  return paths.flat()
}
export async function finishPdfBuild(config: { root: string; outDir: string }, local: boolean) {
  if ((await publicPdfs(join(config.root, 'public'))).length) throw new Error('Keep PDFs outside public/. Use local-materials for testing or verified GitHub Release URLs for production.')
  if (!local) return
  const destination = join(config.outDir, 'materials/experimental')
  await mkdir(destination, { recursive: true })
  for (const file of availableLocalPdfFiles(config.root)) await copyFile(join(config.root, '.vitepress/local-materials', file), join(destination, file))
}
