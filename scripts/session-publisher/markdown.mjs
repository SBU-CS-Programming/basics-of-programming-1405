import { languages } from './naming.mjs'
import { msg, translate } from './messages.mjs'

const sessionHeader = '<CourseSessionHeader />'
const sessionMaterials = '<CourseSessionMaterials hide-unavailable />'
const pdfResource = '<CoursePdfResource />'
const trailingReader = /(?:^|\r?\n)<CoursePdfResource \/>[ \t]*(?:\r?\n)*$/

export function withPdfReader(page, enabled) {
  if (trailingReader.test(page)) {
    return enabled ? page : page.replace(trailingReader, '').trimEnd() + '\n'
  }
  return enabled ? page.trimEnd() + '\n\n' + pdfResource + '\n' : page
}

function questionPageLink(lang, path) {
  return path ? (lang === 'fa' ? '[صفحهٔ پرسش‌ها](' : '[Questions page](') + path + ')' : ''
}

export function text(value) {
  return typeof value === 'string' ? value.replace(/\r\n?/g, '\n').trim() : ''
}
function inline(value) {
  return text(value).replace(/\n/g, ' ').replace(/[\\*_`[\]]/g, '\\$&')
    .replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\{\{/g, '&#123;&#123;')
}
function markdown(value, allowHeadings = false) {
  let fence
  return text(value).split('\n').map(line => {
    const boundary = line.match(/^ {0,3}(`{3,}|~{3,})(.*)$/)
    if (fence) {
      if (boundary && boundary[1][0] === fence[0] && boundary[1].length >= fence.length && !boundary[2].trim()) fence = undefined
      return line
    }
    if (boundary) {
      fence = boundary[1]
      return line
    }
    if (!allowHeadings) line = line.replace(/^(\s{0,3})#/g, '$1\\#')
    return line
      .split(/(`+[^`\n]+`+)/g)
      .map((part, i) => i % 2 ? part : part.replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\{\{/g, '&#123;&#123;'))
      .join('')
  }).join('\n')
}

export function overviewText(locale, summary, overview) {
  const fa = locale === 'fa'
  const concepts = markdown(overview.concepts)
  const outcomes = text(overview.outcomes).split('\n').map(line => line.trim()).filter(Boolean)
    .map(line => '- ' + inline(line.replace(/^[-*]\s+/, ''))).join('\n')
  return [
    sessionHeader, markdown(summary),
    '## ' + (fa ? 'مفاهیم اصلی' : 'Main concepts') + '\n\n' + concepts,
    '## ' + (fa ? 'پس از مطالعه' : 'After studying') + '\n\n' + outcomes,
    '## ' + (fa ? 'منابع' : 'Materials') + ' {#materials}', sessionMaterials
  ].join('\n\n') + '\n'
}
export function pdfText(lang, title, material, questionsPath) {
  const label = translate(lang, msg(material.key))
  const description = lang === 'fa'
    ? 'برای مرور محتوای جلسهٔ «' + inline(title) + '»، فایل ' + label + ' این جلسه را باز کنید.'
    : 'Open the ' + label.toLowerCase() + ' for “' + inline(title) + '” to review the material for this session.'
  return [sessionHeader, description, questionPageLink(lang, questionsPath), pdfResource].filter(Boolean).join('\n\n') + '\n'
}
export function resourceText(lang, material, source, questionsPath) {
  if (source.mode === 'files') {
    const file = withPdfReader(text(source.files[lang]), false).replace(/^<CourseSessionHeader\s*\/>\s*/, '')
    return sessionHeader + '\n\n' + markdown(file, true) + '\n'
  }
  if (material.kind === 'notes') return sessionHeader + '\n\n' + markdown(source.texts[lang], true) + '\n'
  const fa = lang === 'fa'
  const intro = material.questions
    ? (fa ? 'پاسخ‌های زیر را پس از حل پرسش‌ها مرور کنید.' : 'Review these worked solutions after attempting the questions.')
    : (fa ? 'پرسش‌های زیر را حل کنید و نتیجه را با نمونه‌های هر سؤال بسنجید.' : 'Work through the questions and check your results using the examples.')
  const sourceLink = material.questions ? questionPageLink(lang, questionsPath) : ''
  const title = material.questions ? (fa ? 'پاسخ‌های تشریحی' : 'Worked solutions') : (fa ? 'پرسش‌ها' : 'Questions')
  const review = fa ? 'نمونه‌ها و حالت‌های مرزی را بررسی کنید.' : 'Review the examples and any boundary cases.'
  const questionText = source.items.map((item, i) => {
    const { title, body } = item[lang]
    const number = fa ? String(i + 1).replace(/[0-9]/g, n => '۰۱۲۳۴۵۶۷۸۹'[n]) : String(i + 1)
    return '### ' + number + '. ' + inline(title) + ' {#q' + (i + 1) + '}\n\n' + markdown(body)
  })
  return [sessionHeader, intro, sourceLink, '## ' + title, ...questionText,
    '## ' + (fa ? 'بازبینی و مقایسه' : 'Review and compare'), review].filter(Boolean).join('\n\n') + '\n'
}

export function resourceReady(material, source, locales = languages) {
  if (source?.mode === 'files') return locales.every(lang => text(source.files?.[lang]))
  if (material.kind === 'notes') return locales.every(lang => text(source?.texts?.[lang]))
  return Array.isArray(source?.items) && source.items.length > 0
    && source.items.every(item => locales.every(lang => text(item?.[lang]?.title) && text(item?.[lang]?.body)))
}
