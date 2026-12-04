export const languages = ['fa', 'en']
export const slugPattern = /^s[0-9]{2,}-[a-z0-9]+(?:-[a-z0-9]+)*$/
export const sessionPrefix = number => 's' + String(number).padStart(2, '0') + '-'

export function suggestedSlug(title, number) {
  const topic = title.trim().toLowerCase().normalize('NFKD')
    .replace(/\bc\s*\+\s*\+/g, 'cpp').replace(/\bc#/g, 'c-sharp').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 65).replace(/-$/, '')
  return topic ? sessionPrefix(number) + topic : ''
}

export function pagePath(slug, lang, key) {
  return (lang === 'fa' ? 'fa/' : '') + 'sessions/' + slug + (key ? '/' + key : '') + '.md'
}

const pdfPrefix = (slug, key, lang) => 'cpp-1405-1406-' + slug + '-' + key + '-' + lang

export function pdfVersion(file, slug, key, lang) {
  const prefix = pdfPrefix(slug, key, lang) + '-'
  if (!slugPattern.test(slug) || typeof file !== 'string' || !file.startsWith(prefix)) return 0
  const match = file.slice(prefix.length).match(/^(?:experimental-)?v([1-9]\d*)\.pdf$/)
  const version = match ? Number(match[1]) : 0
  return Number.isSafeInteger(version) && version < Number.MAX_SAFE_INTEGER ? version : 0
}

export function suggestedPdfName({ slug, key, lang, assets, current, digest, original }) {
  if (!slugPattern.test(slug)) return ''
  const version = file => pdfVersion(file, slug, key, lang)
  const options = assets.filter(asset => version(asset.file))
  const same = options.find(asset => digest && asset.digest === digest)
  if (same) return same.file
  const latest = Math.max(version(current), ...options.map(asset => version(asset.file)))
  return pdfPrefix(slug, key, lang) + '-v' + Math.max(latest + 1, version(original)) + '.pdf'
}

export function isMarkdownName(name) {
  return typeof name === 'string' && name === name.trim() && name.length <= 200
    && /^[^<>:"/\\|?*\x00-\x1f]+\.md$/i.test(name)
    && !/^(?:con|prn|aux|nul|com[1-9¹²³]|lpt[1-9¹²³])(?:\.|$)/i.test(name)
}
