import assert from 'node:assert/strict'
import test from 'node:test'
import ts from 'typescript'
import { loadCourse, updateRegistry } from './content.mjs'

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
