import { readFile, readdir } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import type { Plugin } from 'vite'

// Keep PDF.js fonts, CMaps and decoders local, with stable names for its worker.
export function pdfjsAssets(): Plugin {
  const root = dirname(createRequire(import.meta.url).resolve('pdfjs-dist/package.json'))
  const assets = async () => [{ name: 'assets/pdfjs/LICENSE', path: join(root, 'LICENSE') }, ...(await Promise.all(['cmaps', 'standard_fonts', 'wasm'].map(async directory =>
    (await readdir(join(root, directory))).map(name => ({
      name: `assets/pdfjs/${directory}/${name}`, path: join(root, directory, name)
    }))
  ))).flat()]
  return {
    name: 'course-pdfjs-assets',
    apply: (_config, { isSsrBuild }) => !isSsrBuild,
    async configureServer(server) {
      const paths = new Map((await assets()).map(asset => [server.config.base + asset.name, asset.path]))
      server.middlewares.use(async (req, res, next) => {
        const path = paths.get(req.url?.split('?')[0] || '')
        if (!path || !['GET', 'HEAD'].includes(req.method || '')) return next()
        try {
          const bytes = await readFile(path)
          res.setHeader('Content-Type', path.endsWith('.wasm') ? 'application/wasm' : path.endsWith('.js') ? 'text/javascript' : 'application/octet-stream')
          res.setHeader('Content-Length', bytes.length)
          res.end(req.method === 'HEAD' ? undefined : bytes)
        } catch (error) { next(error) }
      })
    },
    async generateBundle() {
      for (const asset of await assets()) {
        this.emitFile({ type: 'asset', fileName: asset.name, source: await readFile(asset.path) })
      }
    }
  }
}
