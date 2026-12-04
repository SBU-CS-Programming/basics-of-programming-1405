import ts from 'typescript'
import { stripTypeScriptTypes } from 'node:module'
import { isDeepStrictEqual } from 'node:util'

import { languages, pagePath, pdfVersion, sessionPrefix, slugPattern } from './naming.mjs'
import { overviewText, pdfText, resourceReady, resourceText, text } from './markdown.mjs'
import { msg, PublisherError } from './messages.mjs'

export const courseFile = '.vitepress/course.ts'
export const releaseTag = 'course-materials-1405'
export const materials = [
  { key: 'presentation', kind: 'pdf' },
  { key: 'instructor', kind: 'pdf' },
  { key: 'cheat-sheet', kind: 'pdf' },
  { key: 'workshop', kind: 'questions' },
  { key: 'workshop-solutions', kind: 'questions', questions: 'workshop' },
  { key: 'weekly-questions', kind: 'questions' },
  { key: 'weekly-solutions', kind: 'questions', questions: 'weekly-questions' },
  { key: 'notes', kind: 'notes' }
]

export function assetUrl(repository, file) {
  return repository + '/releases/download/' + releaseTag + '/' + file
}
export async function loadCourse(source) {
  const code = stripTypeScriptTypes(source)
  return await import('data:text/javascript;base64,' + Buffer.from(code).toString('base64'))
}

export function buildPlan(course, draft, currentFiles) {
  const checks = []
  const check = (label, detail, ok) => checks.push({ label: typeof label === 'string' ? msg(label) : label, detail, ok: Boolean(ok) })
  const files = new Map()
  const releases = new Map()
  const { slug } = draft
  const safeSlug = typeof slug === 'string' && slugPattern.test(slug)
  const path = '/sessions/' + (safeSlug ? slug : '')
  const previous = course.courseSessions.find(item => item.path === path)
  const expectedPrefix = sessionPrefix(course.courseSessions.length + 1)
  const slugReady = safeSlug && (draft.existing === true ? Boolean(previous) : !previous && slug.startsWith(expectedPrefix))
  check('slugCheck', slugReady ? slug : msg('slugInvalid', { example: expectedPrefix + 'topic' }), slugReady)
  const next = {
    path, status: 'approved', title: {}, summary: {}, ...(previous?.notes ? { notes: true } : {}),
    materials: { ...previous?.materials }
  }
  for (const lang of languages) {
    const title = text(draft.title?.[lang])
    const summary = text(draft.summary?.[lang])
    const overview = draft.overview?.[lang]
    next.title[lang] = title
    next.summary[lang] = summary
    const languagePattern = lang === 'fa' ? /[\u0600-\u06ff]/ : /[A-Za-z]/
    const localized = languagePattern.test(title) && languagePattern.test(summary)
    check(msg('titleSummary', { language: msg(lang) }), localized ? title : msg('metadataNeeded'), title && summary && localized)
    const route = pagePath(slug, lang)
    if (draft.writeOverview || !previous) {
      const ready = Boolean(text(overview?.concepts) && text(overview?.outcomes))
      check(msg('overview', { language: msg(lang) }), msg(ready ? 'overviewReady' : 'overviewNeeded'), ready)
      if (ready && safeSlug) files.set(route, overviewText(lang, summary, overview))
    } else {
      check(msg('overview', { language: msg(lang) }), msg('overviewKept'), currentFiles.has(route))
    }
  }
  for (const material of materials) {
    const key = material.key
    const source = draft.resources?.[key]
    const existing = key === 'notes' ? previous?.notes : previous?.materials[key]
    if (!source?.selected && !existing) continue
    if (material.kind === 'pdf') {
      const existingAssets = existing || {}
      const assets = { ...existingAssets }
      for (const lang of languages) {
        const selected = source?.assets?.[lang]
        if (!selected) continue
        const file = selected.file
        const validName = safeSlug && pdfVersion(file, slug, key, lang)
        const validHash = selected.sha256 === undefined || /^[0-9a-f]{64}$/.test(selected.sha256)
        check(msg('resourceLanguage', { resource: msg(key), language: msg(lang) }), validName ? file : msg('pdfNameInvalid'), validName && validHash)
        if (validName && validHash) {
          assets[lang] = { file, release: assetUrl(course.courseRepository, file) }
          releases.set(file, { url: assets[lang].release, sha256: selected.sha256 })
        }
      }
      check(key, Object.keys(assets).length ? '' : msg('pdfRequired'), Object.keys(assets).length)
      next.materials[key] = assets
      for (const lang of languages) {
        const route = pagePath(slug, lang, key)
        if (safeSlug && !currentFiles.has(route)) files.set(route, pdfText(lang, next.title[lang], material))
      }
      continue
    }
    if (key === 'notes') next.notes = true
    else next.materials[key] = true
    if (material.questions) {
      const attached = draft.resources?.[material.questions]?.selected || previous?.materials[material.questions]
      check(msg('pairedQuestions', { resource: msg(key) }), attached ? '' : msg('pairedQuestionsNeeded'), attached)
      if (!existing || (source && source.mode !== 'keep')) {
        check(msg('solutionsTiming', { resource: msg(key) }), draft.confirmSolutions === true ? '' : msg('solutionsNeeded'), draft.confirmSolutions === true)
      }
    }
    if ((!source || source.mode === 'keep') && existing) {
      check(key, msg('textKept'), languages.every(lang => currentFiles.has(pagePath(slug, lang, key))))
      continue
    }
    const ready = resourceReady(material, source)
    check(key, msg(ready ? 'bothLanguages' : 'textNeeded'), ready)
    if (ready && safeSlug) {
      for (const lang of languages) {
        const url = (lang === 'fa' ? '/fa' : '') + path + '/' + material.questions
        files.set(pagePath(slug, lang, key), resourceText(lang, material, source, url))
      }
    }
  }
  const finalSessions = course.courseSessions.map(item => item === previous ? next : item)
  if (!previous) finalSessions.push(next)
  for (const session of finalSessions) {
    for (const { key, kind } of materials) {
      if (kind !== 'pdf') continue
      for (const asset of Object.values(session.materials[key] || {})) {
        if (!releases.has(asset.file)) releases.set(asset.file, { url: asset.release })
      }
    }
  }
  return { checks, files, releases, next, previous }
}

function registryArray(src) {
  const ast = ts.createSourceFile(courseFile, src, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS)
  for (const node of ast.statements) {
    if (!ts.isVariableStatement(node)) continue
    const declaration = node.declarationList.declarations.find(item => item.name.getText(ast) === 'courseSessions')
    if (!declaration) continue
    if (declaration.initializer && ts.isArrayLiteralExpression(declaration.initializer)) return { ast, array: declaration.initializer }
    break
  }
  throw new PublisherError('registryMissing')
}
function printable(value, indent = '  ') {
  return JSON.stringify(value, null, 2).replace(/\n/g, '\n' + indent)
}
export function updateRegistry(src, sessions, next) {
  const { ast, array } = registryArray(src)
  if (array.elements.length !== sessions.length || array.elements.some(item => !ts.isObjectLiteralExpression(item))) {
    throw new PublisherError('registryIncompatible')
  }
  const i = sessions.findIndex(item => item.path === next.path)
  if (i === -1) {
    const last = array.elements.at(-1)
    const at = last?.end ?? (array.getStart(ast) + 1)
    const suffix = last ? '' : '\n'
    return src.slice(0, at) + (last ? ',' : '') + '\n  ' + printable(next) + suffix + src.slice(at)
  }
  const previous = sessions[i]
  const entry = array.elements[i]
  const edits = []
  const additions = []
  for (const key of ['title', 'summary', 'materials', 'notes', 'status']) {
    if (isDeepStrictEqual(previous[key], next[key])) continue
    const property = entry.properties.find(prop => ts.isPropertyAssignment(prop)
      && (ts.isIdentifier(prop.name) || ts.isStringLiteral(prop.name)) && prop.name.text === key)
    if (property) edits.push({ start: property.initializer.getStart(ast), end: property.initializer.end, value: printable(next[key], '    ') })
    else additions.push(key + ': ' + printable(next[key], '    '))
  }
  if (additions.length) {
    const at = entry.properties.at(-1).end
    edits.unshift({ start: at, end: at, value: ',\n    ' + additions.join(',\n    ') })
  }
  for (const edit of edits.sort((a, b) => b.start - a.start)) {
    src = src.slice(0, edit.start) + edit.value + src.slice(edit.end)
  }
  return src
}
