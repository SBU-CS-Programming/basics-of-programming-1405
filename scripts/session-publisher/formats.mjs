export const resourceFormats = ['markdown', 'pdf', 'both']
export const includesMarkdown = format => format === 'markdown' || format === 'both'
export const includesPdf = format => format === 'pdf' || format === 'both'

export function publishedMaterial(session, key) {
  return key === 'notes' ? session?.notes : session?.materials[key]
}

export function resourceSelected(session, key, source) {
  if (source?.selected === false) return false
  if (source?.selected === true) return true
  return Boolean(publishedMaterial(session, key))
}

export function publishedPdf(item, value) {
  return item.kind === 'pdf' ? value : value?.pdf
}

export function publishedFormat(item, value) {
  if (item.kind === 'pdf') return 'pdf'
  if (!value?.pdf) return 'markdown'
  return value.markdown ? 'both' : 'pdf'
}

export function draftFormat(item, source, existing) {
  return item.kind === 'pdf' || source?.format === undefined ? publishedFormat(item, existing) : source.format
}

export function changesSolution(item, source, existing) {
  if (source?.selected === false) return false
  if (!item.questions || (!existing && !source?.selected)) return false
  const format = draftFormat(item, source, existing)
  return !existing || format !== publishedFormat(item, existing)
    || (includesMarkdown(format) && source && source.mode !== 'keep')
    || (includesPdf(format) && Object.values(source?.assets || {}).some(Boolean))
}
