// Node-only page-discovery boundary: files alone do not publish a session.
import { readdirSync } from 'node:fs'
import { join } from 'node:path'
import { coursePath, courseSessions, sessionResources, type CourseLanguage } from './course'

export function excludedSessionPages(root = process.cwd()) {
  const languages: CourseLanguage[] = ['en', 'fa']
  const published = new Set(courseSessions.flatMap(session => languages.flatMap(language =>
    [coursePath(session.path, language), ...sessionResources(session, language).map(resource => resource.link)]
      .map(route => `${route.slice(1)}.md`)
  )))
  function walk(directory: string): string[] {
    let entries
    try { entries = readdirSync(join(root, directory), { withFileTypes: true }) }
    catch (error) {
      if ((error as NodeJS.ErrnoException).code === 'ENOENT') return []
      throw error
    }
    return entries.flatMap(entry => {
      const file = `${directory}/${entry.name}`
      return entry.isDirectory() ? walk(file) : file.endsWith('.md') && !published.has(file) ? [file] : []
    })
  }
  return ['sessions', 'fa/sessions'].flatMap(walk)
}
