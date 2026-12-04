import assert from 'node:assert/strict'
import test from 'node:test'
import ts from 'typescript'
import { buildPlan, loadCourse, updateRegistry } from './content.mjs'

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
