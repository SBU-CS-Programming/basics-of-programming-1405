import { errorMessage, msg, PublisherError, translate } from './messages.mjs'
import { isMarkdownName, languages, pagePath, pdfVersion, sessionPrefix, slugPattern, suggestedPdfName, suggestedSlug } from './naming.mjs'
import { resourceReady, resourceText, text, withPdfReader } from './markdown.mjs'
import { changesSolution, draftFormat, includesMarkdown, includesPdf, publishedFormat, publishedMaterial, publishedPdf, resourceSelected } from './formats.mjs'

const get = id => document.getElementById(id)
const storageKey = 'sbu-session-publisher-1405'
const preferenceKey = storageKey + '-language'
const blankPair = () => ({ fa: '', en: '' })
const picked = new Map()
const pendingFiles = new Map()
const markdownDownloads = []
let uiLanguage = readLanguage()
let state
let draft
let prepared
let deployment
let lastChecks
let notice = { content: msg('loading'), error: false }
let busy = false

function readLanguage() {
  try { return localStorage.getItem(preferenceKey) === 'fa' ? 'fa' : 'en' } catch { return 'en' }
}
const t = (key, values) => translate(uiLanguage, msg(key, values))
const withLanguage = (key, lang) => t(key, { language: msg(lang) })
const columnOrder = () => uiLanguage === 'en' ? ['en', 'fa'] : languages
const formatNumber = value => value.toLocaleString(uiLanguage)

function element(name, attributes = {}, children = []) {
  const node = document.createElement(name)
  for (const [key, value] of Object.entries(attributes)) {
    if (key === 'class') node.className = value
    else if (['checked', 'disabled', 'value', 'readOnly'].includes(key)) node[key] = value
    else node.setAttribute(key, value)
  }
  for (const child of children) node.append(child)
  return node
}
function renderNotice() {
  const target = get('message')
  target.textContent = translate(uiLanguage, notice.content)
  target.classList.toggle('error', notice.error)
}
function message(content, error = false) {
  notice = { content, error }
  renderNotice()
}
function applyLanguage() {
  document.documentElement.lang = uiLanguage
  document.documentElement.dir = uiLanguage === 'en' ? 'ltr' : 'rtl'
  document.title = t('pageTitle')
  for (const node of document.querySelectorAll('[data-message]')) node.textContent = t(node.dataset.message)
  const language = get('language')
  language.lang = uiLanguage === 'en' ? 'fa' : 'en'
  language.setAttribute('aria-label', t('switchLanguageLabel'))
  renderNotice()
  if (draft) {
    renderPicker()
    renderSessionName()
    renderMetadata()
    renderResources()
    renderChecklist()
    renderReview()
  }
}
async function api(path, value) {
  let response
  let parsed
  try {
    response = await fetch('/api/' + path, value === undefined ? undefined : {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(value)
    })
    parsed = await response.json()
  } catch {
    throw new PublisherError('offline')
  }
  if (!response.ok) {
    const error = new Error(parsed.error)
    error.localized = parsed.message
    throw error
  }
  return parsed
}
function updateActionButtons() {
  const unavailable = busy || pendingFiles.size > 0
  get('prepare').disabled = unavailable
  const publish = get('publish')
  if (publish) publish.disabled = unavailable
}
function setBusy(value) {
  busy = value
  document.body.classList.toggle('working', value)
  for (const id of ['editor', 'language', 'refresh', 'stop', 'refresh-assets']) get(id).disabled = value
  updateActionButtons()
}
async function action(label, work) {
  if (busy) return
  setBusy(true)
  message(msg(label))
  try { await work() } catch (error) { message(errorMessage(error), true) }
  finally { setBusy(false) }
}
function draftShelf() {
  try { return JSON.parse(localStorage.getItem(storageKey)) || { entries: {} } } catch { return { entries: {} } }
}
function draftKey(value) {
  return value.existing ? value.slug : 'new'
}
function save() {
  try {
    const shelf = draftShelf()
    const key = draftKey(draft)
    shelf.entries[key] = draft
    shelf.active = key
    localStorage.setItem(storageKey, JSON.stringify(shelf))
  } catch {}
}
function saved(key) {
  const shelf = draftShelf()
  return shelf.entries?.[key || shelf.active]
}
function clearSaved() {
  try {
    const shelf = draftShelf()
    const key = draftKey(draft)
    delete shelf.entries[key]
    if (shelf.active === key) delete shelf.active
    localStorage.setItem(storageKey, JSON.stringify(shelf))
  } catch {}
}
const blankQuestion = () => ({ fa: { title: '', body: '' }, en: { title: '', body: '' } })
function blankResource(item, previous) {
  const existing = publishedMaterial(previous, item.key)
  const format = publishedFormat(item, existing)
  return { selected: Boolean(existing), format, mode: existing && includesMarkdown(format) ? 'keep' : 'form', assets: {}, files: blankPair(),
    texts: blankPair(), items: [blankQuestion()] }
}
function sessionBySlug(slug) { return state.sessions.find(item => item.path === '/sessions/' + slug) }
function previous() { return draft.existing ? sessionBySlug(draft.slug) : undefined }
function newDraft(session) {
  return { base: state.base, existing: Boolean(session), slug: session?.path.split('/').at(-1) || '', customSlug: null,
    title: { ...blankPair(), ...session?.title }, summary: { ...blankPair(), ...session?.summary },
    writeOverview: !session, overview: { fa: { concepts: '', outcomes: '' }, en: { concepts: '', outcomes: '' } },
    confirmSolutions: false, removeSession: false,
    resources: Object.fromEntries(state.materials.map(item => [item.key, blankResource(item, session)])) }
}
const nextNumber = () => state.sessions.length + 1
const suggestion = () => suggestedSlug(draft.title.en, nextNumber())
const slugReady = () => slugPattern.test(draft.slug) && (draft.existing || draft.slug.startsWith(sessionPrefix(nextNumber())))

const existingMaterial = item => publishedMaterial(previous(), item.key)
const formatFor = (item, source) => draftFormat(item, source, existingMaterial(item))
const existingPdf = (item, lang) => publishedPdf(item, existingMaterial(item))?.[lang]
const pdfSlot = (item, lang) => 'pdf:' + item.key + ':' + lang

function suggestPdf(item, lang, asset = {}) {
  return suggestedPdfName({ slug: draft.slug, key: item.key, lang, assets: state.assets,
    current: existingPdf(item, lang)?.file, digest: asset.sha256, original: asset.original })
}
function syncSlug() {
  if (draft.existing) return false
  const slug = draft.customSlug ?? suggestion()
  if (draft.slug === slug) return false
  draft.slug = slug
  draft.confirmSolutions = false
  for (const item of state.materials) {
    for (const lang of languages) {
      const asset = draft.resources[item.key].assets[lang]
      if (!asset?.sha256) continue
      asset.suggested = suggestPdf(item, lang, asset)
      if (!asset.customName) asset.file = asset.suggested
    }
  }
  return true
}
function change() {
  lastChecks = undefined
  if (prepared) {
    prepared = undefined
    renderReview()
  }
  get('slug').textContent = draft.existing ? draft.slug : ''
  save()
  renderChecklist()
  for (const update of markdownDownloads) update()
}
function resetSolutionConfirmation(item) {
  if (!item.questions) return
  draft.confirmSolutions = false
  const checkbox = get('confirm-solutions')
  if (checkbox) checkbox.checked = false
}
function resourceChanged(item) {
  resetSolutionConfirmation(item)
  change()
}
function field(label, input) {
  input.setAttribute('aria-label', label)
  return element('label', { class: 'field' }, [element('span', {}, [label]), input])
}
function valueField(label, value, setter, { lang = uiLanguage, multiline = false } = {}) {
  const input = element(multiline ? 'textarea' : 'input', { value, dir: lang === 'en' ? 'ltr' : 'rtl', lang })
  input.addEventListener('input', () => { setter(input.value); change() })
  return field(label, input)
}
function machineName(value) {
  return element('bdi', { class: 'filename', dir: 'ltr' }, [value])
}
function nameEditor({ label, value, suggested, onChange, issue = () => '' }) {
  const input = element('input', { value, dir: 'ltr', spellcheck: 'false', autocomplete: 'off' })
  const reset = element('button', { type: 'button', class: 'secondary' }, [t('useSuggested')])
  const example = element('small', { class: 'muted' }, [t('suggestName'), ' ', machineName(suggested)])
  const status = element('small', { class: 'issue', role: 'status' })
  function update() {
    const error = issue(input.value)
    const shown = Boolean(suggested) && input.value !== suggested
    example.hidden = !shown
    reset.hidden = !shown
    status.textContent = translate(uiLanguage, error)
    input.setAttribute('aria-invalid', String(Boolean(error)))
  }
  function apply() {
    onChange(input.value)
    update()
  }
  input.addEventListener('input', apply)
  reset.addEventListener('click', () => {
    input.value = suggested
    apply()
    input.focus()
  })
  update()
  return element('div', { class: 'name-editor' }, [
    field(label, input), element('div', { class: 'inline-actions' }, [example, reset]), status
  ])
}
function formatField(item, source, format) {
  const select = element('select')
  for (const [value, label] of [['markdown', 'formatMarkdown'], ['pdf', 'formatPdf'], ['both', 'formatBoth']]) {
    select.append(element('option', { value }, [t(label)]))
  }
  select.value = format
  select.addEventListener('change', () => {
    source.format = select.value
    resourceChanged(item)
    renderResources()
  })
  return field(t('resourceFormat'), select)
}
function modeField(item, source, existing) {
  const select = element('select')
  const options = [
    ...(existing ? [['keep', 'keepText']] : []),
    ['form', item.kind === 'notes' ? 'writeNotes' : item.questions ? 'writeAnswers' : 'writeQuestions'],
    ['files', 'importMarkdown']
  ]
  for (const [value, name] of options) select.append(element('option', { value }, [t(name)]))
  select.value = source.mode
  select.addEventListener('change', () => { source.mode = select.value; resourceChanged(item); renderResources() })
  return field(t('writeMethod'), select)
}
function chooseFile(slot, label, accepted, onChange) {
  const input = element('input', { type: 'file', accept: accepted })
  input.addEventListener('change', async () => {
    const file = input.files[0]
    if (!file) return
    const token = Symbol()
    pendingFiles.set(slot, token)
    updateActionButtons()
    const isCurrent = () => pendingFiles.get(slot) === token
    try {
      await onChange(file, isCurrent)
    } catch (error) {
      if (isCurrent()) message(errorMessage(error), true)
    } finally {
      if (isCurrent()) {
        pendingFiles.delete(slot)
        input.value = ''
        updateActionButtons()
      }
    }
  })
  return field(label, input)
}

function renderSessionName() {
  const host = get('session-name')
  host.replaceChildren()
  if (draft.existing) return
  const auto = suggestion()
  const prefix = sessionPrefix(nextNumber())
  host.append(nameEditor({
    label: t('slugName'), value: draft.slug, suggested: auto,
    issue: value => value && !slugReady() ? msg('slugInvalid', { example: prefix + 'topic' }) : '',
    onChange: value => {
      draft.customSlug = value === auto ? null : value
      if (syncSlug()) renderResources()
      change()
    }
  }), element('p', { class: 'muted name-hint' }, [t('slugHint', { prefix })]))
}
function renderMetadata() {
  const host = get('metadata')
  const grid = element('div', { class: 'two-col' })
  for (const lang of columnOrder()) {
    const box = element('div', { class: 'lang-panel', 'data-locale': lang }, [element('strong', {}, [t(lang)])])
    box.append(
      valueField(withLanguage('title', lang), draft.title[lang], value => {
        draft.title[lang] = value
        if (lang === 'en' && !draft.existing) {
          if (syncSlug()) renderResources()
          renderSessionName()
        }
      }, { lang }),
      valueField(withLanguage('summary', lang), draft.summary[lang], value => { draft.summary[lang] = value }, { lang, multiline: true })
    )
    if (draft.writeOverview) {
      box.append(
        valueField(t('concepts'), draft.overview[lang].concepts, value => { draft.overview[lang].concepts = value }, { lang, multiline: true }),
        valueField(t('outcomes'), draft.overview[lang].outcomes, value => { draft.overview[lang].outcomes = value }, { lang, multiline: true })
      )
    }
    grid.append(box)
  }
  host.replaceChildren()
  if (draft.existing) {
    const removal = element('input', { type: 'checkbox', checked: Boolean(draft.removeSession) })
    removal.addEventListener('change', () => {
      draft.removeSession = removal.checked
      change()
      renderMetadata()
      renderResources()
    })
    host.append(element('label', { class: 'check-label' }, [removal, t('removeSession')]),
      element('p', { class: 'muted' }, [t('removeSessionHint')]))
    const checkbox = element('input', { type: 'checkbox', checked: draft.writeOverview, disabled: Boolean(draft.removeSession) })
    checkbox.addEventListener('change', () => { draft.writeOverview = checkbox.checked; change(); renderMetadata() })
    host.append(element('label', { class: 'check-label' }, [checkbox, t('editOverview')]))
  }
  host.append(grid)
}
function renderPicker() {
  const select = element('select')
  select.append(element('option', { value: '' }, [t('newSession')]))
  for (const item of state.sessions) {
    const titles = columnOrder().map(lang => item.title[lang])
    select.append(element('option', { value: item.path.split('/').at(-1) }, [titles.join(' · ')]))
  }
  select.value = draft.existing ? draft.slug : ''
  select.addEventListener('change', () => {
    draft = resume(saved(select.value || 'new'), sessionBySlug(select.value))
    picked.clear()
    pendingFiles.clear()
    updateActionButtons()
    syncSlug()
    renderSessionName()
    renderMetadata()
    renderResources()
    change()
    message('')
  })
  get('session-picker').replaceChildren(field(t('session'), select))
}

function versionFor(file, key, lang) {
  return pdfVersion(file, draft.slug, key, lang)
}
function pdfOptions(key, lang) {
  return state.assets.filter(item => versionFor(item.file, key, lang) > 0)
    .sort((a, b) => versionFor(b.file, key, lang) - versionFor(a.file, key, lang))
}
function currentPdf(item, lang) {
  return draft.resources[item.key].assets[lang] || existingPdf(item, lang)
}
function releasedAsset(file) {
  return state.assets.find(asset => asset.file === file)
}
function pdfIssue(key, lang, asset) {
  if (!versionFor(asset.file, key, lang) || !slugReady()) return msg('pdfNameInvalid')
  const released = releasedAsset(asset.file)
  if (asset.sha256 && released?.digest && released.digest !== asset.sha256) return msg('pdfNameConflict')
  return ''
}
async function choosePdf(file, item, lang, isCurrent) {
  const { key } = item
  if (!slugReady()) throw new PublisherError('pdfNeedsSlug')
  const activeSlug = draft.slug
  if (file.size <= 1000 || (await file.slice(0, 5).text()) !== '%PDF-' ||
      !(await file.slice(Math.max(0, file.size - 1024)).text()).includes('%%EOF')) {
    throw new PublisherError('invalidPdf')
  }
  const digest = [...new Uint8Array(await crypto.subtle.digest('SHA-256', await file.arrayBuffer()))]
    .map(item => item.toString(16).padStart(2, '0')).join('')
  if (!isCurrent()) return
  if (activeSlug !== draft.slug) throw new PublisherError('pdfContextChanged')
  const old = draft.resources[key].assets[lang]
  const same = old?.sha256 === digest
  const chosen = { sha256: digest, original: file.name, customName: Boolean(same && old.customName) }
  chosen.suggested = same && old.suggested ? old.suggested : suggestPdf(item, lang, chosen)
  chosen.file = chosen.customName ? old.file : chosen.suggested
  draft.resources[key].assets[lang] = chosen
  picked.set(pdfSlot(item, lang), { file, sha256: digest })
  resourceChanged(item)
  renderResources()
  message(msg(releasedAsset(chosen.file)?.digest === digest ? 'pdfAlreadyUploaded' : 'pdfReady'))
}
function downloadFile(blob, filename) {
  const url = URL.createObjectURL(blob)
  element('a', { href: url, download: filename }).click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
function pdfEditor(item) {
  const boxes = element('div', { class: 'two-col' })
  const source = draft.resources[item.key]
  for (const lang of columnOrder()) {
    const box = element('div', { class: 'lang-panel', 'data-locale': lang }, [element('strong', {}, [t(lang)])])
    const current = currentPdf(item, lang)
    const options = pdfOptions(item.key, lang)
    const selection = element('select', { dir: 'ltr' })
    const old = existingPdf(item, lang)
    selection.append(element('option', { value: '' }, [t(old ? 'keepPdf' : 'noPdf')]))
    for (const asset of options) selection.append(element('option', { value: asset.file }, [asset.file]))
    const chosen = source.assets[lang]
    const slot = pdfSlot(item, lang)
    function selectRelease(file) {
      if (file) source.assets[lang] = { file }
      else delete source.assets[lang]
      picked.delete(slot)
      pendingFiles.delete(slot)
      updateActionButtons()
      resourceChanged(item)
      renderResources()
    }
    selection.value = !chosen?.sha256 && options.some(asset => asset.file === chosen?.file) ? chosen.file : ''
    selection.addEventListener('change', () => selectRelease(selection.value))
    box.append(field(t('releaseFile'), selection),
      chooseFile(slot, t('choosePdf'), '.pdf,application/pdf', (file, isCurrent) => choosePdf(file, item, lang, isCurrent)))
    if (chosen?.sha256) {
      const record = picked.get(slot)
      const suggestion = chosen.suggested ?? chosen.file
      const download = element('button', { type: 'button', class: 'secondary' }, [t('downloadPdf')])
      const issue = () => pdfIssue(item.key, lang, chosen)
      download.disabled = Boolean(issue())
      download.addEventListener('click', () => downloadFile(record.file, chosen.file))
      box.append(nameEditor({
        label: t('pdfName'), value: chosen.file, suggested: suggestion, issue,
        onChange: value => {
          chosen.file = value
          chosen.customName = value !== suggestion
          download.disabled = Boolean(issue())
          resourceChanged(item)
        }
      }))
      const clear = element('button', { type: 'button', class: 'secondary' }, [t('clearPdf')])
      clear.addEventListener('click', () => selectRelease(''))
      const actions = element('div', { class: 'inline-actions' })
      if (record?.sha256 === chosen.sha256) actions.append(download)
      else if (!releasedAsset(chosen.file)) box.append(element('p', { class: 'muted name-hint' }, [t('selectPdfAgain')]))
      actions.append(clear)
      box.append(actions)
    } else {
      const name = current?.file || (slugReady() ? suggestPdf(item, lang) : '')
      if (name) box.append(element('p', { class: 'muted name-hint' }, [
        t(current ? 'pdfName' : 'suggestName'), ' ', machineName(name)
      ]))
    }
    boxes.append(box)
  }
  return boxes
}



function markdownEditor(item, source) {
  const row = element('div', { class: 'two-col' })
  const suggested = item.key + '.md'
  for (const lang of columnOrder()) {
    const box = element('div', { class: 'lang-panel', 'data-locale': lang }, [element('strong', {}, [t(lang)])])
    const name = () => source.markdownNames?.[lang] ?? suggested
    const needsSlug = Boolean(item.questions && source.mode !== 'files')
    const download = element('button', { type: 'button', class: 'secondary' }, [t('downloadMarkdown')])
    const hint = element('p', { class: 'muted name-hint' })
    const update = () => {
      const issue = !resourceReady(item, source, [lang]) ? 'markdownReadyHint'
        : needsSlug && !slugReady() ? 'markdownSlugHint' : ''
      download.disabled = Boolean(issue) || !isMarkdownName(name())
      hint.hidden = !issue
      hint.textContent = issue ? t(issue) : ''
    }
    const questionsPath = (lang === 'fa' ? '/fa' : '') + '/sessions/' + draft.slug + '/' + item.questions
    download.addEventListener('click', () => {
      const markdown = resourceText(lang, item, source, questionsPath)
      const page = withPdfReader(markdown, includesPdf(formatFor(item, source)))
      downloadFile(new Blob([page], { type: 'text/markdown;charset=utf-8' }), name())
    })
    box.append(
      element('p', { class: 'source-path muted' }, [
        t('markdownRoute'), ' ', machineName(pagePath(draft.slug || sessionPrefix(nextNumber()) + 'topic', lang, item.key))
      ]),
      nameEditor({
        label: withLanguage('markdownName', lang), value: name(), suggested,
        issue: value => isMarkdownName(value) ? '' : msg('markdownInvalid'),
        onChange: value => {
          source.markdownNames ??= {}
          source.markdownNames[lang] = value
          save()
          update()
        }
      }),
      download, hint
    )
    markdownDownloads.push(update)
    update()
    row.append(box)
  }
  return row
}
function textResourceEditor(item, existing) {
  const source = draft.resources[item.key]
  const isNotes = item.kind === 'notes'
  const body = element('div')
  body.append(modeField(item, source, existing))
  if (source.mode === 'keep') return body
  if (source.mode === 'files' || isNotes) {
    const row = element('div', { class: 'two-col' })
    for (const lang of columnOrder()) {
      if (source.mode === 'files') {
        const control = element('div')
        const slot = 'markdown:' + item.key + ':' + lang
        control.append(chooseFile(slot, withLanguage('chooseMarkdown', lang), '.md,.markdown,text/markdown,text/plain',
          async (file, isCurrent) => {
            if (file.size > 400_000) throw new PublisherError('markdownTooLarge')
            const content = await file.text()
            if (!isCurrent() || source.mode !== 'files') return
            source.files[lang] = content
            source.importNames ??= {}
            source.importNames[lang] = file.name
            resourceChanged(item)
            renderResources()
          }))
        if (source.files[lang]) {
          const uploaded = source.importNames?.[lang]
          const label = element('small', { class: 'muted' }, [t('markdownImported')])
          if (uploaded) label.append(' ', element('bdi', { class: 'filename' }, [uploaded]))
          const clear = element('button', { type: 'button', class: 'secondary' }, [t('clearMarkdown')])
          clear.addEventListener('click', () => {
            pendingFiles.delete(slot)
            updateActionButtons()
            source.files[lang] = ''
            if (source.importNames) delete source.importNames[lang]
            resourceChanged(item)
            renderResources()
          })
          control.append(element('div', { class: 'inline-actions' }, [label, clear]))
        }
        row.append(control)
      } else {
        row.append(valueField(withLanguage('noteText', lang), source.texts[lang], value => { source.texts[lang] = value }, { lang, multiline: true }))
      }
    }
    body.append(row)
  } else {
    for (const [index, question] of source.items.entries()) {
      const row = element('div', { class: 'two-col' })
      for (const lang of columnOrder()) {
        row.append(element('div', {}, [
          valueField(withLanguage('title', lang), question[lang].title, value => {
            question[lang].title = value
            resetSolutionConfirmation(item)
          }, { lang }),
          valueField(withLanguage(item.questions ? 'answerBody' : 'questionBody', lang), question[lang].body, value => {
            question[lang].body = value
            resetSolutionConfirmation(item)
          }, { lang, multiline: true })
        ]))
      }
      const heading = element('div', { class: 'section-heading' }, [element('strong', {}, [
        t(item.questions ? 'answerNumber' : 'questionNumber', { number: formatNumber(index + 1) })
      ])])
      if (source.items.length > 1) {
        const remove = element('button', { type: 'button', class: 'secondary' }, [t('removeRow')])
        remove.addEventListener('click', () => { source.items.splice(index, 1); resourceChanged(item); renderResources() })
        heading.append(remove)
      }
      body.append(element('div', { class: 'question' }, [heading, row]))
    }
    const add = element('button', { type: 'button', class: 'secondary' }, [t(item.questions ? 'addAnswer' : 'addQuestion')])
    add.addEventListener('click', () => { source.items.push(blankQuestion()); resourceChanged(item); renderResources() })
    body.append(add)
  }
  body.append(markdownEditor(item, source))
  return body
}
function needsSolutionConfirmation() {
  if (draft.removeSession) return false
  return state.materials.some(item => changesSolution(item, draft.resources[item.key], existingMaterial(item)))
}
function renderResources() {
  const host = get('resources')
  host.replaceChildren()
  markdownDownloads.length = 0
  for (const item of state.materials) {
    const source = draft.resources[item.key]
    const existing = existingMaterial(item)
    const selected = resourceSelected(previous(), item.key, source)
    const toggle = element('input', { type: 'checkbox', checked: selected, disabled: Boolean(draft.removeSession) })
    toggle.addEventListener('change', () => {
      source.selected = toggle.checked
      resourceChanged(item)
      renderResources()
    })
    const control = element('div', { class: 'resource-control' }, [element('label', {}, [toggle, t(item.key)])])
    if (existing) control.append(element('small', { class: selected ? '' : 'removed' }, [t(selected ? 'published' : 'removedOnPublish')]))
    else if (!selected && languages.some(lang => pdfOptions(item.key, lang).length)) {
      control.append(element('small', { class: 'available' }, [t('pdfAvailable')]))
    }
    const card = element('section', { class: 'resource', 'data-material': item.key }, [control])
    if (selected) {
      const format = draftFormat(item, source, existing)
      const body = element('div', { class: 'resource-body' })
      if (item.kind !== 'pdf') body.append(formatField(item, source, format))
      if (includesMarkdown(format)) {
        const hasPublishedText = existing && includesMarkdown(publishedFormat(item, existing))
        body.append(element('div', { 'data-resource-format': 'markdown' }, [
          ...(format === 'both' ? [element('h3', {}, [t('formatMarkdown')])] : []),
          textResourceEditor(item, hasPublishedText)
        ]))
      }
      if (includesPdf(format)) {
        body.append(element('div', { 'data-resource-format': 'pdf' }, [
          ...(format === 'both' ? [element('h3', {}, [t('formatPdf')])] : []), pdfEditor(item)
        ]))
      }
      card.append(body)
    }
    host.append(card)
  }
  if (needsSolutionConfirmation()) {
    const agree = element('input', { type: 'checkbox', id: 'confirm-solutions', checked: draft.confirmSolutions })
    agree.addEventListener('change', () => { draft.confirmSolutions = agree.checked; change() })
    host.append(element('label', { class: 'check-label' }, [agree, t('confirmSolutions')]))
  }
}
function localChecks() {
  const checks = []
  const add = (label, detail, ok) => checks.push({ label, detail, ok: Boolean(ok) })
  if (draft.removeSession) {
    const target = previous()
    add(msg('removeSessionCheck'), target ? target.title[uiLanguage] : msg('removeSessionMissing'), Boolean(target && draft.existing))
    return checks
  }
  const validSlug = slugReady()
  add(msg('slugCheck'), validSlug ? draft.slug : msg('slugInvalid', { example: sessionPrefix(nextNumber()) + 'topic' }), validSlug)
  for (const lang of columnOrder()) {
    const chars = lang === 'fa' ? /[\u0600-\u06ff]/ : /[A-Za-z]/
    const valid = chars.test(draft.title[lang]) && chars.test(draft.summary[lang])
    add(msg('titleSummary', { language: msg(lang) }), valid ? '' : msg('metadataNeeded'), valid)
    if (draft.writeOverview) {
      const overviewReady = text(draft.overview[lang].concepts) && text(draft.overview[lang].outcomes)
      add(msg('overview', { language: msg(lang) }), overviewReady ? '' : msg('overviewNeeded'), overviewReady)
    }
  }
  for (const item of state.materials) {
    const source = draft.resources[item.key]
    const existing = existingMaterial(item)
    if (!resourceSelected(previous(), item.key, source)) continue
    const format = draftFormat(item, source, existing)
    if (includesPdf(format)) {
      const pdfs = columnOrder().map(lang => ({ lang, asset: currentPdf(item, lang) })).filter(item => item.asset)
      if (!pdfs.length) add(msg('resourceFormatCheck', { resource: msg(item.key), format: 'PDF' }), msg('pdfRequired'), false)
      for (const { lang, asset } of pdfs) {
        const issue = pdfIssue(item.key, lang, asset)
        const inRelease = releasedAsset(asset.file)
        add(msg('resourceLanguage', { resource: msg(item.key), language: msg(lang) }),
          issue || (inRelease ? asset.file : msg('pdfCheckDetail', { file: asset.file, detail: msg('uploadPdf') })), !issue && inRelease)
      }
    }
    if (includesMarkdown(format)) {
      const valid = source.mode === 'keep' || resourceReady(item, source)
      add(msg('resourceFormatCheck', { resource: msg(item.key), format: 'Markdown' }), valid ? '' : msg('textNeeded'), valid)
    }
    if (item.questions) {
      const paired = resourceSelected(previous(), item.questions, draft.resources[item.questions])
      add(msg('pairedQuestions', { resource: msg(item.key) }), paired ? '' : msg('pairedQuestionsNeeded'), paired)
    }
  }
  if (needsSolutionConfirmation()) add(msg('solutionsCheck'), '', draft.confirmSolutions)
  return checks
}
function renderChecklist(checks = lastChecks || localChecks()) {
  const ordered = [...checks.filter(item => !item.ok), ...checks.filter(item => item.ok)]
  get('checks').replaceChildren(...ordered.map(item => {
    const row = element('li', {}, [
      element('div', { class: 'check-row' }, [
        element('span', { class: 'check-icon' + (item.ok ? '' : ' pending'), 'aria-label': t(item.ok ? 'ready' : 'incomplete') }, [item.ok ? '✓' : '•']),
        element('strong', {}, [translate(uiLanguage, item.label)])
      ])
    ])
    if (item.detail) row.append(element('small', { dir: 'auto' }, [translate(uiLanguage, item.detail)]))
    return row
  }))
  get('check-count').textContent = t('readyCount', {
    ready: formatNumber(checks.filter(item => item.ok).length), total: formatNumber(checks.length)
  })
}
function link(address, content) {
  return element('a', { href: address, target: '_blank', rel: 'noopener noreferrer' }, [content])
}
function renderReview() {
  const review = get('review')
  const host = get('review-content')
  review.hidden = !prepared && !deployment
  if (prepared) {
    const button = element('button', { type: 'button', class: 'primary', id: 'publish', disabled: busy || pendingFiles.size > 0 }, [t('publish')])
    button.addEventListener('click', () => {
      const confirmation = prepared.action === 'removeSession' ? 'confirmRemoveSession'
        : prepared.deleted?.length ? 'confirmRemoveResources' : 'confirmPublish'
      if (!prepared || !window.confirm(t(confirmation, { title: prepared.title[uiLanguage] }))) return
      action('pushing', async () => {
        const published = await api('publish', { id: prepared.id })
        prepared = undefined
        clearSaved()
        await loadState(false).catch(() => {})
        showDeployment(published)
      })
    })
    const removed = new Set(prepared.deleted || [])
    const files = element('details', {}, [
      element('summary', {}, [t('filesToPublish', { count: formatNumber(prepared.paths.length) })]),
      element('ul', { dir: 'ltr' }, prepared.paths.map(path => element('li', { class: removed.has(path) ? 'removed-path' : '' },
        [removed.has(path) ? '− ' : '', path])))
    ])
    const [first, second] = columnOrder()
    host.replaceChildren(
      element('p', {}, [prepared.title[first], ' · ', element('bdi', { lang: second }, [prepared.title[second]])]),
      files, element('div', { class: 'actions' }, [button])
    )
  } else if (deployment) {
    const pages = deployment.pages
    host.replaceChildren(
      element('p', { role: 'status' }, [translate(uiLanguage, deployment.status)]),
      element('div', { class: 'inline-actions' }, [
        link(deployment.url, t('actions')),
        ...(pages ? columnOrder().map(lang => link(pages[lang], t(lang + 'Page'))) : [])
      ])
    )
  }
}
async function showDeployment(published) {
  const active = {
    status: msg('commitPending', { commit: published.commit.slice(0, 7) }), url: published.actionsPage,
    action: published.action || 'publish'
  }
  deployment = active
  renderReview()
  message(msg('pushed'))
  for (let i = 0; i < 15; i++) {
    try {
      const result = await api('deployment?commit=' + published.commit)
      if (deployment !== active) return
      active.url = result.url
      if (result.status === 'live') {
        active.action = result.action || active.action
        active.status = msg(active.action === 'removeSession' ? 'deployRemovedSession' : active.action === 'removeResources' ? 'deployUpdated' : 'deployLive')
        active.pages = active.action === 'removeSession' ? undefined : result
        renderReview()
        message(msg('deploySuccess'))
        return
      }
      if (result.status === 'failed') {
        active.status = msg('deployFailed')
        renderReview()
        message(msg('deployIncomplete'), true)
        return
      }
      if (result.status === 'unknown') break
      renderReview()
    } catch { break }
    await new Promise(resolve => setTimeout(resolve, 12_000))
  }
  if (deployment !== active) return
  active.status = msg('deployFollow')
  renderReview()
}
function resume(prior, session) {
  const next = newDraft(session)
  if (!prior || prior.existing !== Boolean(session) || (session && prior.slug !== next.slug)) return next
  next.title = prior.title
  next.summary = prior.summary
  next.writeOverview = prior.writeOverview
  next.overview = prior.overview
  next.confirmSolutions = prior.confirmSolutions
  next.removeSession = Boolean(prior.removeSession) && Boolean(session)
  for (const item of state.materials) {
    const fromDraft = prior.resources?.[item.key]
    const target = next.resources[item.key]
    if (!fromDraft) continue
    const existing = publishedMaterial(session, item.key)
    const resource = { ...target, ...fromDraft, format: draftFormat(item, fromDraft, existing) }
    if (resource.mode === 'keep' && (!existing || !includesMarkdown(publishedFormat(item, existing)))) resource.mode = 'form'
    next.resources[item.key] = resource
  }
  if (!session) {
    next.slug = prior.slug
    next.customSlug = prior.customSlug ?? null
  }
  return next
}
async function loadState(keep) {
  const priorDraft = keep ? draft || saved() : null
  state = await api('state')
  const entry = priorDraft?.existing ? sessionBySlug(priorDraft.slug) : undefined
  if (!keep) picked.clear()
  pendingFiles.clear()
  updateActionButtons()
  draft = priorDraft?.existing && !entry ? newDraft() : resume(priorDraft, entry)
  syncSlug()
  get('release-link').href = state.releasePage
  get('layout').hidden = false
  renderPicker()
  renderSessionName()
  renderMetadata()
  renderResources()
  change()
  const updated = priorDraft && priorDraft.base !== state.base
  message(state.releaseError || msg(updated ? 'updatedSessions' : 'sessionsReady'), Boolean(state.releaseError))
}
get('language').addEventListener('click', () => {
  uiLanguage = uiLanguage === 'fa' ? 'en' : 'fa'
  try { localStorage.setItem(preferenceKey, uiLanguage) } catch {}
  applyLanguage()
})
get('refresh').addEventListener('click', () => action('refreshing', () => loadState(true)))
get('stop').addEventListener('click', () => action('stopping', async () => {
  await api('stop', {})
  deployment = undefined
  get('layout').hidden = true
  get('refresh').hidden = true
  get('stop').hidden = true
  message(msg('stopped'))
}))
get('refresh-assets').addEventListener('click', () => action('refreshingAssets', async () => {
  state.assets = await api('release')
  renderResources()
  change()
  message(msg('assetsRefreshed'))
}))
get('prepare').addEventListener('click', () => action('preparing', async () => {
  prepared = undefined
  deployment = undefined
  renderReview()
  const result = await api('prepare', draft)
  lastChecks = result.checks
  renderChecklist()
  if (result.id) {
    prepared = result
    message(msg('prepared'))
    renderReview()
    get('review').scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  } else {
    message(result.message || msg('completeChecklist'), !result.message)
  }
}))
applyLanguage()
action('loading', () => loadState(true))
