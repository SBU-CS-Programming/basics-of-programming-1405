import ts from 'typescript'
import { stripTypeScriptTypes } from 'node:module'
import { isDeepStrictEqual } from 'node:util'

import { languages, pagePath, pdfVersion, sessionPrefix, slugPattern } from './naming.mjs'
import { overviewText, pdfText, resourceReady, resourceText, text, withPdfReader } from './markdown.mjs'
import { msg, PublisherError } from './messages.mjs'
import { changesSolution, draftFormat, includesMarkdown, includesPdf, publishedFormat, publishedMaterial, publishedPdf, resourceFormats, resourceSelected } from './formats.mjs'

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

function isSessionFile(file, slug) {
  return file === 'sessions/' + slug + '.md' || file === 'fa/sessions/' + slug + '.md'
    || file.startsWith('sessions/' + slug + '/') || file.startsWith('fa/sessions/' + slug + '/')
}
function addReleases(releases, sessions) {
  for (const session of sessions) {
    for (const material of materials) {
      const assets = publishedPdf(material, publishedMaterial(session, material.key))
      for (const asset of Object.values(assets || {})) {
        if (!releases.has(asset.file)) releases.set(asset.file, { url: asset.release })
      }
    }
  }
}

export function buildPlan(course, draft, currentFiles) {
  const checks = []
  const check = (label, detail, ok) => checks.push({ label: typeof label === 'string' ? msg(label) : label, detail, ok: Boolean(ok) })
  const files = new Map()
  const deletions = new Set()
  const releases = new Map()
  const { slug } = draft
  const safeSlug = typeof slug === 'string' && slugPattern.test(slug)
  const path = '/sessions/' + (safeSlug ? slug : '')
  const previous = course.courseSessions.find(item => item.path === path)
  const expectedPrefix = sessionPrefix(course.courseSessions.length + 1)
  if (draft.removeSession) {
    const removable = safeSlug && draft.existing === true && Boolean(previous)
    check('slugCheck', removable ? slug : msg('slugInvalid', { example: expectedPrefix + 'topic' }), removable)
    check('removeSessionCheck', previous?.title?.en || previous?.title?.fa || slug || msg('removeSessionMissing'), removable)
    if (removable) {
      for (const file of currentFiles.keys()) {
        if (isSessionFile(file, slug)) deletions.add(file)
      }
      addReleases(releases, course.courseSessions.filter(item => item !== previous))
    }
    return { checks, files, deletions, releases, next: undefined, previous, mode: 'remove-session' }
  }
  const slugReady = safeSlug && (draft.existing === true ? Boolean(previous) : !previous && slug.startsWith(expectedPrefix))
  check('slugCheck', slugReady ? slug : msg('slugInvalid', { example: expectedPrefix + 'topic' }), slugReady)
  const next = {
    path, status: 'approved', title: {}, summary: {}, ...(previous && Object.hasOwn(previous, 'notes') ? { notes: previous.notes } : {}),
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
    const existing = publishedMaterial(previous, key)
    if (existing && source?.selected === false) {
      for (const lang of languages) {
        const route = pagePath(slug, lang, key)
        if (currentFiles.has(route)) deletions.add(route)
      }
      if (key === 'notes') delete next.notes
      else delete next.materials[key]
      continue
    }
    if (!source?.selected && !existing) continue
    const format = draftFormat(material, source, existing)
    if (!resourceFormats.includes(format)) {
      check(key, msg('formatNeeded'), false)
      continue
    }
    const published = publishedFormat(material, existing)
    const hasPdf = includesPdf(format)
    const hasMarkdown = includesMarkdown(format)
    const paths = languages.map(lang => ({
      lang, route: pagePath(slug, lang, key),
      questionsPath: material.questions ? (lang === 'fa' ? '/fa' : '') + path + '/' + material.questions : undefined
    }))

    if (material.questions) {
      const attached = resourceSelected(previous, material.questions, draft.resources?.[material.questions])
      check(msg('pairedQuestions', { resource: msg(key) }), attached ? '' : msg('pairedQuestionsNeeded'), attached)
      if (changesSolution(material, source, existing)) {
        check(msg('solutionsTiming', { resource: msg(key) }), draft.confirmSolutions === true ? '' : msg('solutionsNeeded'), draft.confirmSolutions === true)
      }
    }

    let record = true
    if (hasPdf) {
      const assets = { ...publishedPdf(material, existing) }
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
      check(msg('resourceFormatCheck', { resource: msg(key), format: 'PDF' }),
        Object.keys(assets).length ? '' : msg('pdfRequired'), Object.keys(assets).length)
      record = material.kind === 'pdf' ? assets : { pdf: assets, ...(hasMarkdown ? { markdown: true } : {}) }
    }
    if (key === 'notes') next.notes = record
    else next.materials[key] = record

    if (hasMarkdown) {
      const keep = existing && includesMarkdown(published) && (!source || source.mode === 'keep')
      const ready = keep ? paths.every(({ route }) => currentFiles.has(route))
        : source?.mode !== 'keep' && resourceReady(material, source)
      check(msg('resourceFormatCheck', { resource: msg(key), format: 'Markdown' }),
        msg(keep ? (ready ? 'textKept' : 'textNeeded') : ready ? 'bothLanguages' : 'textNeeded'), ready)
      if (ready && safeSlug) {
        for (const { lang, route, questionsPath } of paths) {
          if (!keep || hasPdf !== includesPdf(published)) {
            const body = keep ? currentFiles.get(route) : resourceText(lang, material, source, questionsPath)
            files.set(route, withPdfReader(body, hasPdf))
          }
        }
      }
    } else if (safeSlug) {
      for (const { lang, route, questionsPath } of paths) {
        if (!currentFiles.has(route) || (existing && includesMarkdown(published))) {
          files.set(route, pdfText(lang, next.title[lang], material, questionsPath))
        }
      }
    }
  }
  const finalSessions = course.courseSessions.map(item => item === previous ? next : item)
  if (!previous) finalSessions.push(next)
  addReleases(releases, finalSessions)
  return { checks, files, deletions, releases, next, previous }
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
  const removals = []
  const propertyIndex = key => entry.properties.findIndex(prop => ts.isPropertyAssignment(prop)
    && (ts.isIdentifier(prop.name) || ts.isStringLiteral(prop.name)) && prop.name.text === key)
  for (const key of ['title', 'summary', 'materials', 'notes', 'status']) {
    if (isDeepStrictEqual(previous[key], next[key])) continue
    const index = propertyIndex(key)
    if (next[key] === undefined) {
      if (index !== -1) removals.push(index)
      continue
    }
    if (index !== -1) {
      const property = entry.properties[index]
      edits.push({ start: property.initializer.getStart(ast), end: property.initializer.end, value: printable(next[key], '    ') })
    } else additions.push(key + ': ' + printable(next[key], '    '))
  }
  for (const index of removals.sort((a, b) => b - a)) {
    const property = entry.properties[index]
    if (index === entry.properties.length - 1) {
      if (index === 0) {
        edits.push({ start: property.getStart(ast), end: property.end, value: '' })
      } else {
        const previousEnd = entry.properties[index - 1].end
        const offset = src.slice(previousEnd, property.getStart(ast)).indexOf(',')
        if (offset === -1) throw new PublisherError('registryIncompatible')
        edits.push({ start: previousEnd + offset, end: property.end, value: '' })
      }
    } else {
      edits.push({ start: property.getStart(ast), end: entry.properties[index + 1].getStart(ast), value: '' })
    }
  }
  if (additions.length) {
    const lastRemaining = entry.properties.filter((_, index) => !removals.includes(index)).at(-1) ?? entry.properties.at(-1)
    if (!lastRemaining) throw new PublisherError('registryIncompatible')
    edits.unshift({ start: lastRemaining.end, end: lastRemaining.end, value: ',\n    ' + additions.join(',\n    ') })
  }
  for (const edit of edits.sort((a, b) => b.start - a.start)) {
    src = src.slice(0, edit.start) + edit.value + src.slice(edit.end)
  }
  return src
}

export function removeRegistrySession(src, sessions, path) {
  const { ast, array } = registryArray(src)
  if (array.elements.length !== sessions.length || array.elements.some(item => !ts.isObjectLiteralExpression(item))) {
    throw new PublisherError('registryIncompatible')
  }
  const index = sessions.findIndex(item => item.path === path)
  if (index === -1) throw new PublisherError('registryIncompatible')
  const elements = array.elements
  if (elements.length === 1) {
    const start = array.getStart(ast) + 1
    const end = array.end - 1
    return src.slice(0, start) + src.slice(end)
  }
  if (index < elements.length - 1) {
    const start = elements[index].getStart(ast)
    const end = elements[index + 1].getStart(ast)
    return src.slice(0, start) + src.slice(end)
  }
  const previousEnd = elements[index - 1].end
  const offset = src.slice(previousEnd, elements[index].getStart(ast)).indexOf(',')
  if (offset === -1) throw new PublisherError('registryIncompatible')
  return src.slice(0, previousEnd + offset) + src.slice(elements[index].end)
}
