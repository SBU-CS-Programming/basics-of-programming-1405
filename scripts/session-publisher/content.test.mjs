import assert from 'node:assert/strict'
import test from 'node:test'
import ts from 'typescript'
import { buildPlan, loadCourse, removeRegistrySession, updateRegistry } from './content.mjs'

test('editing a newly generated session replaces its quoted properties', async () => {
  const source = 'export const courseSessions = []\n'
  const session = {
    path: '/sessions/s01-registry-test', status: 'approved',
    title: { en: 'Initial title', fa: 'عنوان اولیه' },
    summary: { en: 'Initial summary', fa: 'خلاصهٔ اولیه' }, materials: { workshop: true }
  }
  const inserted = updateRegistry(source, [], session)
  const next = {
    ...session, title: { ...session.title, en: 'Edited title' },
    summary: { ...session.summary, fa: 'خلاصهٔ ویرایش‌شده' },
    notes: true, materials: { workshop: true, 'workshop-solutions': true }
  }
  const edited = updateRegistry(inserted, [session], next)
  const ast = ts.createSourceFile('course.ts', edited, ts.ScriptTarget.Latest, true)
  const entry = ast.statements[0].declarationList.declarations[0].initializer.elements[0]
  const keys = entry.properties.map(prop => prop.name.text)

  assert.deepEqual(keys, ['path', 'status', 'title', 'summary', 'materials', 'notes'])
  assert.deepEqual((await loadCourse(edited)).courseSessions, [next])
  assert.equal(updateRegistry(edited, [next], next), edited)
})

function draftWith(resources, existing = false) {
  return {
    slug: 's01-resource-pdfs', existing, writeOverview: !existing, confirmSolutions: false,
    title: { en: 'Resource formats', fa: 'قالب‌های منابع' },
    summary: { en: 'Choose the resource format for each activity.', fa: 'برای هر فعالیت قالب منبع را انتخاب کنید.' },
    overview: {
      en: { concepts: 'Format choices', outcomes: 'Identify each format' },
      fa: { concepts: 'انتخاب قالب', outcomes: 'تشخیص هر قالب' }
    },
    resources
  }
}

const repository = 'https://github.com/sbu-cs-programming/basics-of-programming-1405'
const pdfFile = key => 'cpp-1405-1406-s01-resource-pdfs-' + key + '-en-v1.pdf'
const pdf = key => ({ selected: true, format: 'pdf', assets: { en: { file: pdfFile(key) } } })
const oneQuestion = [{ en: { title: 'Example', body: 'Work through a complete example.' }, fa: { title: 'نمونه', body: 'یک نمونهٔ کامل را حل کنید.' } }]
const both = key => ({ ...pdf(key), format: 'both', mode: 'form', items: oneQuestion })

test('all eight resource categories can publish a PDF with paired site pages and only supplied languages', () => {
  const draft = draftWith({
    presentation: pdf('presentation'), instructor: pdf('instructor'), 'cheat-sheet': pdf('cheat-sheet'),
    workshop: pdf('workshop'), 'workshop-solutions': both('workshop-solutions'),
    'weekly-questions': both('weekly-questions'), 'weekly-solutions': pdf('weekly-solutions'),
    notes: { ...pdf('notes'), format: 'both', mode: 'form', texts: { en: 'Additional notes.', fa: 'یادداشت تکمیلی.' } }
  })
  const course = { courseRepository: repository, courseSessions: [] }
  const blocked = buildPlan(course, draft, new Map())
  assert.equal(blocked.checks.filter(check => check.label.key === 'solutionsTiming' && !check.ok).length, 2)

  draft.confirmSolutions = true
  const plan = buildPlan(course, draft, new Map())
  assert(plan.checks.every(check => check.ok))
  assert.equal(plan.releases.size, 8)
  assert.equal(plan.files.size, 18)
  assert.deepEqual(Object.keys(plan.next.materials.workshop.pdf), ['en'])
  assert.equal(plan.next.materials['workshop-solutions'].markdown, true)
  assert.equal(plan.next.materials['weekly-questions'].markdown, true)
  assert.equal(plan.next.notes.markdown, true)

  const route = 'sessions/s01-resource-pdfs/'
  assert.doesNotMatch(plan.files.get(route + 'workshop.md'), /## Questions/)
  assert.match(plan.files.get(route + 'weekly-solutions.md'), /\[Questions page\]\(\/sessions\/s01-resource-pdfs\/weekly-questions\)/)
  assert.match(plan.files.get('fa/' + route + 'workshop-solutions.md'), /### ۱\. نمونه \{#q1\}/)
  for (const [path, body] of plan.files) {
    if (path.includes('/s01-resource-pdfs/')) assert.match(body, /<CoursePdfResource \/>\n$/)
  }
})

test('keeping a published Markdown body adds or removes its PDF reader without rewriting the text', () => {
  const route = 'sessions/s01-resource-pdfs/'
  const en = '<CourseSessionHeader />\n\n## Worked solutions\n\n### 1. Worked exercise {#q1}\n\nCourse-specific Markdown for the answer.\n'
  const fa = '<CourseSessionHeader />\n\n## پاسخ‌های تشریحی\n\n### ۱. پاسخ نمونه {#q1}\n\nمتن دست‌نخوردهٔ پاسخ.\n'
  const files = new Map([
    [route + 'workshop-solutions.md', en], ['fa/' + route + 'workshop-solutions.md', fa],
    [route + 'workshop.md', 'English questions'], ['fa/' + route + 'workshop.md', 'Persian questions'],
    ['sessions/s01-resource-pdfs.md', 'English overview'], ['fa/sessions/s01-resource-pdfs.md', 'Persian overview']
  ])
  const base = draftWith({}, true)
  const existing = {
    path: '/sessions/' + base.slug, status: 'approved', title: base.title, summary: base.summary,
    materials: { workshop: true, 'workshop-solutions': true }
  }
  const course = { courseRepository: repository, courseSessions: [existing] }
  const unchanged = buildPlan(course, draftWith({ 'workshop-solutions': { selected: true, mode: 'keep' } }, true), files)
  assert(unchanged.checks.every(check => check.ok))
  assert.equal(unchanged.files.size, 0)

  const draft = draftWith({ 'workshop-solutions': { ...pdf('workshop-solutions'), format: 'both', mode: 'keep' } }, true)
  assert(buildPlan(course, draft, files).checks.some(check => check.label.key === 'solutionsTiming' && !check.ok))
  draft.confirmSolutions = true
  const combined = buildPlan(course, draft, files)
  assert(combined.checks.every(check => check.ok))
  assert.equal(combined.files.get(route + 'workshop-solutions.md'), en + '\n<CoursePdfResource />\n')
  assert.equal(combined.files.get('fa/' + route + 'workshop-solutions.md'), fa + '\n<CoursePdfResource />\n')

  const markdown = draftWith({ 'workshop-solutions': { selected: true, format: 'markdown', mode: 'keep' } }, true)
  markdown.confirmSolutions = true
  const removed = buildPlan({ ...course, courseSessions: [combined.next] }, markdown, new Map([...files, ...combined.files]))
  assert(removed.checks.every(check => check.ok))
  assert.equal(removed.files.get(route + 'workshop-solutions.md'), en)
  assert.equal(removed.files.get('fa/' + route + 'workshop-solutions.md'), fa)
  assert.equal(removed.next.materials['workshop-solutions'], true)
  assert.equal(removed.releases.size, 0)
})

test('PDF-only solutions still require the corresponding questions and a Release PDF', () => {
  const draft = draftWith({ 'weekly-solutions': { selected: true, format: 'pdf' } })
  draft.confirmSolutions = true
  const plan = buildPlan({ courseRepository: repository, courseSessions: [] }, draft, new Map())
  assert(plan.checks.some(check => check.label.key === 'pairedQuestions' && !check.ok))
  assert(plan.checks.some(check => check.detail?.key === 'pdfRequired' && !check.ok))
})

const removalSlug = 's01-remove-materials'
const removalPath = '/sessions/' + removalSlug
const removalTitle = { en: 'Removal', fa: 'حذف' }
const removalSummary = { en: 'Removal summary', fa: 'خلاصهٔ حذف' }
const removalPresentation = 'cpp-1405-1406-s01-remove-materials-presentation-en-v1.pdf'
const removalRelease = repository + '/releases/download/course-materials-1405/' + removalPresentation
const removalSession = {
  path: removalPath, status: 'approved', title: removalTitle, summary: removalSummary,
  notes: true, materials: {
    presentation: { en: { file: removalPresentation, release: removalRelease } },
    workshop: true, 'workshop-solutions': true
  }
}
const removalFiles = () => {
  const files = new Map()
  for (const prefix of ['', 'fa/']) {
    for (const key of [undefined, 'presentation', 'workshop', 'workshop-solutions', 'notes']) {
      const route = (prefix ? prefix : '') + 'sessions/' + removalSlug + (key ? '/' + key : '') + '.md'
      files.set(route, 'existing')
    }
  }
  return files
}
const removalDraft = resources => ({
  existing: true, slug: removalSlug, title: removalTitle, summary: removalSummary,
  writeOverview: false, confirmSolutions: false, resources
})

test('unchecking published resources removes their pages, metadata and Release references', () => {
  const course = { courseRepository: repository, courseSessions: [removalSession] }
  const blocked = buildPlan(course, removalDraft({
    workshop: { selected: false, format: 'markdown', mode: 'keep' },
    'workshop-solutions': { selected: true, format: 'markdown', mode: 'keep' }
  }), removalFiles())
  assert(blocked.checks.some(check => check.label?.key === 'pairedQuestions' && !check.ok))

  const removed = buildPlan(course, removalDraft({
    presentation: { selected: false, format: 'pdf' },
    workshop: { selected: false, format: 'markdown', mode: 'keep' },
    'workshop-solutions': { selected: false, format: 'markdown', mode: 'keep' },
    notes: { selected: false, format: 'markdown', mode: 'form' }
  }), removalFiles())
  assert(removed.checks.every(check => check.ok))
  assert.deepEqual(removed.next.materials, {})
  assert.equal(Object.hasOwn(removed.next, 'notes'), false)
  assert.equal(removed.releases.size, 0)
  assert.deepEqual([...removed.deletions].sort(), [
    'fa/sessions/' + removalSlug + '/notes.md', 'fa/sessions/' + removalSlug + '/presentation.md',
    'fa/sessions/' + removalSlug + '/workshop-solutions.md', 'fa/sessions/' + removalSlug + '/workshop.md',
    'sessions/' + removalSlug + '/notes.md', 'sessions/' + removalSlug + '/presentation.md',
    'sessions/' + removalSlug + '/workshop-solutions.md', 'sessions/' + removalSlug + '/workshop.md'
  ])
  assert.equal(removed.files.size, 0)
})

test('removing a complete session deletes overview, resources and stray files and drops its Release references', () => {
  const otherPdf = 'cpp-1405-1406-s02-other-presentation-en-v1.pdf'
  const other = {
    path: '/sessions/s02-other', status: 'approved',
    title: { en: 'Other', fa: 'دیگر' }, summary: { en: 'Other summary', fa: 'خلاصهٔ دیگر' },
    materials: { presentation: { en: { file: otherPdf, release: repository + '/releases/download/course-materials-1405/' + otherPdf } } }
  }
  const files = removalFiles()
  files.set('sessions/' + removalSlug + '/extra-note.md', 'stray')
  const course = { courseRepository: repository, courseSessions: [removalSession, other] }
  const plan = buildPlan(course, {
    existing: true, removeSession: true, slug: removalSlug, title: { fa: '', en: '' }, summary: { fa: '', en: '' },
    writeOverview: false, resources: {}
  }, files)
  assert(plan.checks.every(check => check.ok))
  assert.equal(plan.mode, 'remove-session')
  assert.equal(plan.previous, removalSession)
  assert.equal(plan.files.size, 0)
  assert.equal(plan.deletions.size, 11)
  assert(plan.deletions.has('sessions/' + removalSlug + '/extra-note.md'))
  assert(plan.deletions.has('fa/sessions/' + removalSlug + '.md'))
  assert.deepEqual([...plan.releases.keys()], [otherPdf])
  const missing = buildPlan(course, { existing: true, removeSession: true, slug: 's01-unknown', resources: {} }, new Map())
  assert(missing.checks.some(check => !check.ok))
  assert.equal(missing.deletions.size, 0)
})

test('registry edits remove optional notes and material keys without damaging other sessions', async () => {
  const source = 'export const courseSessions = [\n  {\n    "path": "/sessions/s01-test",\n    "status": "approved",\n    "title": { "en": "T", "fa": "ت" },\n    "summary": { "en": "S", "fa": "س" },\n    "materials": { "presentation": { "en": { "file": "a.pdf", "release": "https://example.test/a.pdf" } } },\n    "notes": true\n  }\n]\n'
  const loaded = await loadCourse(source)
  const withoutNotes = { ...loaded.courseSessions[0] }
  delete withoutNotes.notes
  const edited = updateRegistry(source, loaded.courseSessions, withoutNotes)
  assert.equal(edited.includes('"notes"'), false)
  const reloaded = await loadCourse(edited)
  assert.equal(Object.hasOwn(reloaded.courseSessions[0], 'notes'), false)
  assert.deepEqual(reloaded.courseSessions[0].materials, withoutNotes.materials)
  const withoutMaterials = { ...reloaded.courseSessions[0], materials: {} }
  const editedAgain = updateRegistry(edited, reloaded.courseSessions, withoutMaterials)
  assert.deepEqual((await loadCourse(editedAgain)).courseSessions[0].materials, {})
})

test('removing a session from the registry keeps the remaining entries valid at every position', async () => {
  const make = slug => ({
    path: '/sessions/' + slug, status: 'approved',
    title: { en: slug, fa: slug }, summary: { en: slug, fa: slug }, materials: { workshop: true }
  })
  const [a, b, c] = ['s01-a', 's02-b', 's03-c'].map(make)
  let source = 'export const courseSessions = []\n'
  source = updateRegistry(source, [], a)
  source = updateRegistry(source, [a], b)
  source = updateRegistry(source, [a, b], c)
  const all = (await loadCourse(source)).courseSessions
  const paths = value => value.map(item => item.path)
  assert.deepEqual(paths((await loadCourse(removeRegistrySession(source, all, b.path))).courseSessions), [a.path, c.path])
  assert.deepEqual(paths((await loadCourse(removeRegistrySession(source, all, a.path))).courseSessions), [b.path, c.path])
  assert.deepEqual(paths((await loadCourse(removeRegistrySession(source, all, c.path))).courseSessions), [a.path, b.path])
  const one = 'export const courseSessions = []\n'
  const single = updateRegistry(one, [], a)
  const empty = removeRegistrySession(single, [a], a.path)
  assert.deepEqual((await loadCourse(empty)).courseSessions, [])
  assert.match(empty, /export const courseSessions = \[\]/)
})
