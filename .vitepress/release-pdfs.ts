import { mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { courseRepository, courseSessions, releasePdfPreviewDir, sessionResources } from './course'

const downloadConcurrency = 6

export async function copyReleasePdfs(outDir: string) {
  const downloads = courseSessions
    .filter(session => session.status === 'approved')
    .flatMap(session => sessionResources(session, 'en', 'release'))
    .flatMap(resource => resource.downloads)

  const unique = new Map<string, { link: string; file: string }>()
  for (const { link } of downloads) {
    const file = link.split('/').at(-1) || ''
    if (!/^[a-z0-9][a-z0-9.-]*\.pdf$/.test(file) ||
      link !== `${courseRepository}/releases/download/course-materials-1405/${file}`) {
      throw new Error(`Invalid Release URL for PDF ${file}`)
    }
    if (!unique.has(file)) unique.set(file, { link, file })
  }
  if (!unique.size) return
  const destination = join(outDir, releasePdfPreviewDir)
  await mkdir(destination, { recursive: true })

  const queue = [...unique.values()]
  async function worker() {
    while (queue.length) {
      const { link, file } = queue.shift()!
      const response = await fetch(link, { signal: AbortSignal.timeout(30_000) })
      if (!response.ok) throw new Error(`Cannot download Release PDF ${file} (HTTP ${response.status})`)
      const bytes = Buffer.from(await response.arrayBuffer())
      if (bytes.subarray(0, 5).toString() !== '%PDF-' || !bytes.subarray(-1024).toString().includes('%%EOF')) {
        throw new Error(`Release asset ${file} is not a complete PDF`)
      }
      await writeFile(join(destination, file), bytes)
    }
  }
  await Promise.all(Array.from({ length: Math.min(downloadConcurrency, queue.length) }, () => worker()))
}
