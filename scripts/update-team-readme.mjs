// Use Node 24's built-in type stripping; the project package is CommonJS.
import { readFile, writeFile } from 'node:fs/promises'
import { stripTypeScriptTypes } from 'node:module'

const teamSource = await readFile(new URL('../.vitepress/course.ts', import.meta.url), 'utf8')
/** @type {typeof import('../.vitepress/course')} */
const { courseTeamFor } = await import(`data:text/javascript;base64,${Buffer.from(stripTypeScriptTypes(teamSource)).toString('base64')}`)
const courseTeam = courseTeamFor('en')

const readmeUrl = new URL('../README.md', import.meta.url)
const source = await readFile(readmeUrl, 'utf8')
const newline = source.includes('\r\n') ? '\r\n' : '\n'
/** @param {typeof courseTeam.instructor} person */
const link = person => `[${person.name}](${person.url})`
const section = [
  '<!-- course-team:start — generated from .vitepress/course.ts -->',
  '## Course team',
  '',
  `**Instructor:** ${link(courseTeam.instructor)}`,
  '',
  `**Head Teaching Assistant:** ${link(courseTeam.headTA)}`,
  '',
  '**Teaching Assistants** — listed alphabetically by surname:',
  '',
  ...courseTeam.assistants.map(person => `- ${link(person)}`),
  '<!-- course-team:end -->'
].join(newline)
const marker = /<!-- course-team:start[^\r\n]*-->[\s\S]*?<!-- course-team:end -->/
if (!marker.test(source)) throw new Error('README team markers are missing; refusing to change unrelated content.')
const result = source.replace(marker, section)
if (process.argv.includes('--check')) {
  if (result !== source) {
    console.error('README team section is stale. Run node scripts/update-team-readme.mjs.')
    process.exitCode = 1
  } else console.log('README team section matches .vitepress/course.ts.')
} else if (result !== source) {
  await writeFile(readmeUrl, result)
  console.log('Updated only the README team section.')
} else console.log('README team section is already current.')
