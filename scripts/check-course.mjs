// Verify data-driven links that VitePress cannot discover inside Vue templates.
import assert from 'node:assert/strict'
import { readFile, access, readdir } from 'node:fs/promises'
import { stripTypeScriptTypes } from 'node:module'
import { fileURLToPath } from 'node:url'
import { createMarkdownRenderer } from 'vitepress'

const root = new URL('../', import.meta.url)
const source = await readFile(new URL('.vitepress/course.ts', root), 'utf8')
const mermaidSource = await readFile(new URL('.vitepress/mermaid.ts', root), 'utf8')
const courseUrl = `data:text/javascript;base64,${Buffer.from(stripTypeScriptTypes(source)).toString('base64')}`
const mermaidUrl = `data:text/javascript;base64,${Buffer.from(stripTypeScriptTypes(mermaidSource)).toString('base64')}`
/** @type {typeof import('../.vitepress/course')} */
const course = await import(courseUrl)
const { mermaidMarkdown } = await import(mermaidUrl)
const md = await createMarkdownRenderer(fileURLToPath(root), { config: mermaidMarkdown })
/** @type {Map<string, { level: string, title: string, id: string | null }[]>} */
const structures = new Map()
const { courseSessions, coursePath, sessionNumber, sessionPage, sessionResources, materialTypes, resourceTypes, sessionResourceValue, sessionResourceContent, courseRepository } = course
/** @type {import('../.vitepress/course').CourseLanguage[]} */
const courseLanguages = ['en', 'fa']
// Both renderers and the README generator share these localized roster records.
const roster = [course.courseTeam.instructor, course.courseTeam.headTA, ...course.courseTeam.assistants]
assert.equal(new Set(roster.map(person => person.url)).size, roster.length, 'Each team member needs a distinct profile')
for (const person of roster) {
  assert.match(person.url, /^https:\/\/github\.com\/[A-Za-z0-9-]+$/, 'Preserve the verified public GitHub profile')
  for (const language of courseLanguages) {
    assert(person.name[language].trim() && person.surname[language].trim(), 'Supply both localized names and surnames')
    assert(person.name[language].endsWith(person.surname[language]), 'The explicit surname must match the displayed name')
  }
  assert.match(person.name.fa, /[\u0600-\u06ff]/, 'Persian names must use Persian script')
}
assert.deepEqual(Intl.Collator.supportedLocalesOf(courseLanguages), courseLanguages, 'Both locale collators are required')
const sourceOrder = course.courseTeam.assistants.map(person => person.url)
for (const language of courseLanguages) {
  const team = course.courseTeamFor(language)
  assert.equal(team.instructor.name, course.courseTeam.instructor.name[language])
  assert.equal(team.headTA.name, course.courseTeam.headTA.name[language])
  const surnames = team.assistants.map(person => roster.find(record => record.url === person.url)?.surname[language])
  surnames.forEach((surname, index) => {
    assert(surname, 'Localized roster must preserve the source profiles')
    if (index) {
      const previous = surnames[index - 1]
      assert(previous)
      assert(previous.localeCompare(surname, language, { sensitivity: 'base' }) <= 0, 'Sort by the current language surname')
    }
  })
}
assert.deepEqual(course.courseTeam.assistants.map(person => person.url), sourceOrder, 'Localization must not mutate the roster')
console.log('PASS: localized team names, role separation, profile uniqueness and independent surname sorting.')
const mermaidHtml = md.render('```mermaid\nflowchart TD\n  A["شروع"] --> B["پایان"]\n```', {})
assert.match(mermaidHtml, /^<CourseMermaid source="flowchart%20TD[^"]+" \/>\s*$/, 'Mermaid fences must render through the shared component')
assert(mermaidHtml.includes(encodeURIComponent('شروع')), 'Mermaid sources must be encoded safely for Vue templates')
const plainFence = md.render('```text\nplain\n```', {})
assert.doesNotMatch(plainFence, /CourseMermaid/, 'Ordinary fences must remain code blocks')
assert.match(plainFence, /plain/, 'Ordinary fences must keep their content')
console.log('PASS: Mermaid fences render through the shared component while ordinary fences remain code blocks.')
const local = process.argv.includes('--local')
const production = process.argv.includes('--production')
const manifest = process.argv.includes('--manifest')
const missingReleases = []
const filenames = new Set()
const paths = new Set()
const pdfs = new Set()
const localPdfs = new Set()
// An initial site can have no sessions; its core bilingual pages remain required.
for (const language of courseLanguages) {
  for (const page of ['index', 'schedule', 'resources', 'team']) {
    await access(new URL(`${language === 'fa' ? 'fa/' : ''}${page}.md`, root))
  }
}
let markdownPages = 0
for (const [index, session] of courseSessions.entries()) {
  assert.match(session.path, /^\/sessions\/[a-z0-9-]+$/, 'Use a stable session slug without a locale or extension')
  assert(!paths.has(session.path), `Duplicate session path: ${session.path}`)
  paths.add(session.path)
  assert(!('number' in session), 'Session numbers must come from array order')
  assert.equal(sessionNumber(session), String(index + 1).padStart(2, '0'))
  assert(['illustrative', 'approved'].includes(session.status), `Invalid status for ${session.path}`)
  if (production) assert.equal(session.status, 'approved', `Approve the session before publication: ${session.path}`)
  for (const key of Object.keys(session.materials)) {
    assert(materialTypes.some(type => type.key === key), `Unknown material category: ${key}`)
  }
  for (const type of resourceTypes) {
    const { key } = type
    const value = sessionResourceValue(session, key)
    if (value === undefined) continue
    const object = value !== null && typeof value === 'object' && !Array.isArray(value)
    if (type.format === 'pdf') {
      assert(object, `Expected PDF language records for ${key}`)
    } else {
      assert(typeof value === 'boolean' || object, `Expected Markdown or a PDF record for ${key}`)
      if (object) {
        assert('pdf' in value && Object.hasOwn(value, 'pdf') && Object.keys(value).every(field => ['pdf', 'markdown'].includes(field)),
          `Use a pdf record and an optional markdown flag for ${key}`)
        assert(!('markdown' in value) || value.markdown === true, `Set markdown to true for both formats in ${key}`)
        assert(value.pdf !== null && typeof value.pdf === 'object' && !Array.isArray(value.pdf), `Invalid PDF language records for ${key}`)
      }
    }
    const pdf = sessionResourceContent(session, key).pdf
    if (!pdf) continue
    const languages = Object.keys(pdf)
    assert(languages.length && languages.every(language => ['en', 'fa'].includes(language)), 'Declare only supplied PDF language records')
    for (const language of courseLanguages) {
      if (!Object.hasOwn(pdf, language)) continue
      /** @type {import('../.vitepress/course').PdfAsset | undefined} */
      const asset = pdf[language]
      assert(asset && typeof asset.file === 'string', 'Each PDF language needs a filename')
      const slug = session.path.split('/').at(-1)
      assert.match(asset.file, new RegExp(`^cpp-1405-1406-${slug}-${key}-${language}(?:-experimental)?-v\\d+\\.pdf$`), 'Use a language-specific versioned filename')
      assert(!filenames.has(asset.file), `Duplicate PDF filename: ${asset.file}`)
      filenames.add(asset.file)
      if (local) {
        const bytes = await readFile(new URL(`.vitepress/local-materials/${asset.file}`, root))
        assert(bytes.length > 1000 && bytes.subarray(0, 5).toString() === '%PDF-', `Missing or invalid local PDF: ${asset.file}`)
        assert(bytes.subarray(-1024).toString().includes('%%EOF'), `Truncated PDF: ${asset.file}`)
        localPdfs.add(asset.file)
      }
      if (asset.release) {
        assert.equal(asset.release, `${courseRepository}/releases/download/course-materials-1405/${asset.file}`, 'Use the exact annual-release asset URL')
        pdfs.add(asset.release)
      } else missingReleases.push(asset.file)
      if (manifest) console.log(`${asset.file}\n  Planned upload destination (unverified): ${courseRepository}/releases/download/course-materials-1405/${asset.file}`)
    }
  }
  for (const language of courseLanguages) {
    assert(session.title[language]?.trim() && session.summary[language]?.trim(), `Missing ${language} metadata`)
    const resources = sessionResources(session, language, local ? 'local' : 'release')
    const pages = [coursePath(session.path, language), ...resources.map(item => item.link)]
    assert.equal(new Set(pages).size, pages.length, 'Duplicate resource page links')
    for (const page of pages) {
      const file = page.slice(1) + '.md'
      await access(new URL(file, root))
      const context = sessionPage(file)
      assert(context, `Missing session context for ${file}`)
      assert.equal(context?.session.path, session.path, `Incorrect session for ${file}`)
      assert.equal(context?.language, language, `Incorrect locale for ${file}`)
      const markdown = await readFile(new URL(file, root), 'utf8')
      assert(markdown.includes('<CourseSessionHeader />'), `Missing shared header in ${file}`)
      const readers = markdown.match(/^<CoursePdfResource \/>[ \t]*$/gm) || []
      assert.equal(readers.length, context.resource?.hasPdf ? 1 : 0, `Use the shared PDF reader for a resource with a PDF: ${file}`)
      if (context.resource?.hasPdf && context.resource.hasMarkdown) {
        assert(markdown.trimEnd().endsWith('<CoursePdfResource />'), `Place the PDF reader after the Markdown body: ${file}`)
      }
      if (context.resource?.hasPdf && !context.resource.hasMarkdown) {
        assert(!/\]\([^)]*\.pdf\)|<object|<iframe/.test(markdown), `Keep PDF URLs and viewer markup in the shared component: ${file}`)
      }
      assert(!/^title:|^prev:|^next:/m.test(markdown), `Use the shared title and omit bottom-pager frontmatter in ${file}`)
      const tokens = md.parse(markdown, {})
      const headings = tokens.flatMap((token, index) => token.type === 'heading_open'
        ? [{ level: token.tag, title: tokens[index + 1].content.replace(/\s*\{#[^}]+\}\s*$/, ''),
          id: tokens[index + 1].content.match(/\{#([^}]+)\}\s*$/)?.[1] || token.attrGet('id') }] : [])
      structures.set(file, headings)
      const fa = language === 'fa'
      if (!context.resource) {
        assert.deepEqual(headings.map(heading => [heading.level, heading.title]),
          (fa ? ['مفاهیم اصلی', 'پس از مطالعه', 'منابع'] : ['Main concepts', 'After studying', 'Materials']).map(title => ['h2', title]),
          `Overview sections must follow the shared template: ${file}`)
      } else if (!context.resource.hasMarkdown) {
        assert.equal(headings.length, 0, `The shared PDF component supplies reader/download headings: ${file}`)
      } else if (['workshop', 'workshop-solutions', 'weekly-questions', 'weekly-solutions'].includes(context.resource.key)) {
        const solutions = context.resource.key.endsWith('solutions')
        const section = solutions ? (fa ? 'پاسخ‌های تشریحی' : 'Worked solutions') : (fa ? 'پرسش‌ها' : 'Questions')
        assert.deepEqual(headings.filter(heading => heading.level === 'h2').map(heading => heading.title),
          [section, fa ? 'بازبینی و مقایسه' : 'Review and compare'], `Exercise section order differs: ${file}`)
        assert.equal(headings[0].level, 'h2', file)
        assert.equal(headings.at(-1)?.level, 'h2', file)
        const questions = headings.slice(1, -1)
        assert(questions.length, `Missing exercises: ${file}`)
        questions.forEach((heading, index) => {
          assert.equal(heading.level, 'h3', `Numbered exercises belong below their section: ${file}`)
          assert.equal(heading.id, `q${index + 1}`, `Keep stable sequential question anchors: ${file}`)
        })
      }
      assert(!/local website testing|local test edition|pending publication|بررسی محلی وب‌سایت/i.test(markdown), `Development notice in ${file}`)
      const minimumLength = context.resource?.hasPdf && !context.resource.hasMarkdown ? 60 : 100
      assert(markdown.replace(/<[^>]*>/g, '').trim().length > minimumLength, `Missing readable content in ${file}`)
      markdownPages++
    }
  }
}
for (const [file, headings] of structures) {
  if (!file.startsWith('fa/')) assert.deepEqual(headings.map(heading => heading.level),
    structures.get(`fa/${file}`)?.map(heading => heading.level), `Locale heading hierarchy differs: ${file}`)
  if (file.endsWith('-solutions.md')) {
    const questionsFile = file.replace(/workshop-solutions\.md$/, 'workshop.md').replace(/weekly-solutions\.md$/, 'weekly-questions.md')
    assert(structures.has(questionsFile), `Publish the matching questions for ${file}`)
    if (sessionPage(file)?.resource?.hasMarkdown && sessionPage(questionsFile)?.resource?.hasMarkdown) {
      assert.deepEqual(headings.filter(heading => heading.level === 'h3').map(heading => heading.id),
        structures.get(questionsFile)?.filter(heading => heading.level === 'h3').map(heading => heading.id),
        `Questions and worked solutions must correspond: ${file}`)
    }
  }
}
// A missing translation must not hide the available one or create a phantom download.
/** @type {import('../.vitepress/course').CourseSession} */
const oneLanguage = {
  path: '/sessions/validation-fixture', status: 'approved',
  title: { en: 'Validation', fa: 'اعتبارسنجی' }, summary: { en: 'Validation', fa: 'اعتبارسنجی' },
  materials: { presentation: { en: { file: 'cpp-1405-1406-validation-fixture-presentation-en-v1.pdf' } } }
}
for (const language of courseLanguages) {
  const resource = sessionResources(oneLanguage, language, 'local')[0]
  assert.equal(resource.link, coursePath(`${oneLanguage.path}/presentation`, language))
  assert.deepEqual(resource.downloads.map(item => item.language), ['en'])
  assert.equal(sessionResources(oneLanguage, language, 'local', [])[0].downloads.length, 0)
  assert.equal(sessionResources(oneLanguage, language, 'release')[0].downloads.length, 0)
}
// Any PDF under public/ would be copied to production regardless of links.
/**
 * @param {URL} directory
 * @returns {Promise<string[]>}
 */
async function publicPdfFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true })
  return (await Promise.all(entries.map(entry => entry.isDirectory()
    ? publicPdfFiles(new URL(`${entry.name}/`, directory))
    : Promise.resolve(/\.pdf$/i.test(entry.name) ? [entry.name] : [])))).flat()
}
assert.deepEqual(await publicPdfFiles(new URL('public/', root)), [], 'PDF binaries must stay outside public/')
if (local) {
  const onDisk = (await readdir(new URL('.vitepress/local-materials/', root))).filter(file => file.endsWith('.pdf')).sort()
  assert.deepEqual(onDisk, [...filenames].sort(), 'Local PDF directory must match the declared inventory')
}
console.log(`PASS: 8 core pages, ${courseSessions.length} ordered sessions, ${markdownPages} localized overview/resource pages, correct declared formats.`)
console.log('PASS: overview/PDF/exercise structures, locale heading hierarchy, and question/solution anchors agree.')
console.log(local ? `PASS: ${localPdfs.size} separate local PDFs exist with PDF headers and end markers.` : `PASS: ${filenames.size} PDF filenames validated. Use --local to check local files.`)
console.log(`${pdfs.size} Release URLs declared; ${missingReleases.length} assets still need verified Release URLs.`)
if (production && missingReleases.length) {
  console.error('NOT READY: production PDF downloads have not all been uploaded and verified. Run --manifest for the planned destinations.')
  process.exitCode = 1
}
