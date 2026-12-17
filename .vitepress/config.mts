import { defineConfigWithTheme, type DefaultTheme } from 'vitepress'
import { courseAssetLink, courseBase, courseLocales, courseLogo, coursePath, courseRepository, courseSessions, courseTeamFor, sessionLabel, sessionPage, sessionResources } from './course'
import { availableLocalPdfFiles, localPdfPlugin, finishPdfBuild } from './local-pdfs'
import { pdfjsAssets } from './pdfjs-assets'
import { copyReleasePdfs } from './release-pdfs'
import { excludedSessionPages } from './session-pages'
import { mermaidMarkdown } from './mermaid'

const localPdfPreview = process.env.COURSE_LOCAL_PDFS === '1'
const releasePdfPreview = !localPdfPreview && process.env.COURSE_RELEASE_PDFS === '1'
const pdfMode = localPdfPreview ? 'local' : 'release'
const localPdfFiles = localPdfPreview ? availableLocalPdfFiles() : []

function courseTheme(persian: boolean): DefaultTheme.Config {
  const prefix = persian ? '/fa' : ''
  const language = persian ? 'fa' : 'en'
  const course = courseLocales[language]
  const label = (en: string, fa: string) => persian ? fa : en
  return {
    siteTitle: `${course.identity} ${course.code}`,
    logo: courseLogo,
    nav: [
      { text: course.pages.course, link: `${prefix}/` },
      { text: course.pages.schedule, link: `${prefix}/schedule` },
      { text: course.pages.resources, link: `${prefix}/resources` },
      { text: course.pages.team, link: `${prefix}/team` }
    ],
    sidebar: [{
      text: course.heading,
      items: [
        { text: label('Course overview', 'معرفی درس'), link: `${prefix}/` },
        { text: course.sessionLibrary, link: `${prefix}/schedule` },
        { text: course.pages.resources, link: `${prefix}/resources` },
        { text: course.pages.team, link: `${prefix}/team` }
      ]
    }, {
      text: course.sessionLibrary,
      items: courseSessions.map(session => ({
        text: sessionLabel(session, language), link: coursePath(session.path, language), collapsed: true,
        items: sessionResources(session, language, pdfMode).map(resource => ({
          text: resource.label, link: resource.link
        }))
      }))
    }],
    socialLinks: [{ icon: 'github', link: courseRepository, ariaLabel: course.repositoryLabel }],
    outline: { level: [2, 3], label: label('On this page', 'در این صفحه') },
    // Navigation lives in the course menu, outline and session breadcrumbs.
    docFooter: { prev: false, next: false },
    langMenuLabel: label('Change language', 'تغییر زبان'),
    sidebarMenuLabel: label('Course menu', 'فهرست درس'),
    returnToTopLabel: label('Return to top', 'بازگشت به بالا'),
    skipToContentLabel: label('Skip to content', 'رفتن به محتوا'),
    darkModeSwitchLabel: label('Appearance', 'نمایش'),
    lightModeSwitchTitle: label('Switch to light theme', 'نمایش روشن'),
    darkModeSwitchTitle: label('Switch to dark theme', 'نمایش تیره'),
    notFound: {
      title: label('Page not found', 'صفحه پیدا نشد'),
      quote: label('Return to the course overview to find sessions and resources.', 'برای پیدا کردن جلسه‌ها و منابع، به صفحهٔ معرفی درس برگردید.'),
      linkLabel: label('Go to course overview', 'رفتن به معرفی درس'),
      linkText: label('Course overview', 'معرفی درس')
    }
  }
}

// https://vitepress.dev/reference/site-config
export default defineConfigWithTheme<DefaultTheme.Config & { localPdfPreview?: boolean; localPdfFiles?: string[]; releasePdfPreview?: boolean }>({
  title: courseLocales.en.title,
  titleTemplate: false,
  description: courseLocales.en.description,
  base: courseBase,
  outDir: localPdfPreview ? '.vitepress/cache/local-site' : '.vitepress/dist',
  vite: { plugins: [pdfjsAssets(), ...(localPdfPreview ? [localPdfPlugin()] : [])] },
  async buildEnd(config) {
    await finishPdfBuild(config, localPdfPreview)
    if (releasePdfPreview) await copyReleasePdfs(config.outDir)
  },
  head: [
    ['link', { rel: 'icon', type: 'image/png', sizes: '32x32', href: `${courseBase}brand/favicon-32.png` }],
    ['link', { rel: 'icon', type: 'image/svg+xml', sizes: 'any', href: `${courseBase}brand/favicon.svg` }]
  ],
  srcExclude: [
    'README.md', 'CONTRIBUTING.md', 'docs/maintenance.md', 'docs/session-publisher*.md', 'api-examples.md', 'markdown-examples.md',
    ...excludedSessionPages()
  ],
  ignoreDeadLinks: false,
  markdown: {
    theme: { light: 'github-light', dark: 'github-dark' },
    config(md) {
      mermaidMarkdown(md)
    },
    codeTransformers: [{
      name: 'course-comment-contrast',
      preprocess(_code, options) {
        // GitHub's comment gray is too faint on the course's tinted surfaces.
        options.colorReplacements = {
          'github-light': { '#6a737d': '#586474' },
          'github-dark': { '#6a737d': '#a4b6d0' }
        }
      }
    }]
  },
  transformHead({ pageData }) {
    // Preload the Persian webfont only where it is used; Latin pages keep the system stack.
    if (!pageData.relativePath.startsWith('fa/')) return []
    return [['link', { rel: 'preload', href: `${courseBase}fonts/vazirmatn/Vazirmatn-Variable.woff2`, as: 'font', type: 'font/woff2', crossorigin: 'anonymous' }]]
  },
  transformPageData(pageData) {
    // Discard old per-page pager overrides as well as VitePress's automatic chain.
    const { prev, next, ...frontmatter } = pageData.frontmatter
    pageData.frontmatter = frontmatter
    const context = sessionPage(pageData.relativePath)
    if (!context) return
    const { session, language, resource } = context
    const title = resource ? `${resource.label} — ${session.title[language]}` : session.title[language]
    pageData.title = title
    pageData.description = resource ? `${resource.label}: ${session.summary[language]}` : session.summary[language]
    pageData.frontmatter.title = title
    pageData.frontmatter.description = pageData.description
  },
  locales: {
    root: { label: courseLocales.en.label, lang: courseLocales.en.lang, dir: courseLocales.en.dir, themeConfig: courseTheme(false) },
    fa: {
      label: courseLocales.fa.label, lang: courseLocales.fa.lang, dir: courseLocales.fa.dir,
      title: courseLocales.fa.title,
      description: courseLocales.fa.description,
      themeConfig: courseTheme(true)
    }
  },
  themeConfig: {
    localPdfPreview,
    localPdfFiles,
    releasePdfPreview,
    search: {
      provider: 'local',
      options: {
        // Index custom page content; team anchors must match CourseTeam headings.
        _render(src, env, md) {
          const language = env.relativePath?.startsWith('fa/') ? 'fa' : 'en'
          const course = courseLocales[language]
          const sessionIndex = courseSessions.map(session => `- [${sessionLabel(session, language)}](${coursePath(session.path, language)}) — ${session.summary[language]}`).join('\n') || course.sessionsEmpty
          if (src.includes('<CourseHome')) {
            return md.render(`# ${course.title} {#course-title}\n\n${course.description}\n\n## ${course.sessionLibrary} {#session-library}\n\n${sessionIndex}`, env)
          }
          src = src.replace('<CourseSessions />', sessionIndex)
          const context = sessionPage(env.relativePath || '')
          if (context) {
            const { session, resource } = context
            const title = resource ? `${resource.label} — ${session.title[language]}` : session.title[language]
            src = src.replace('<CourseSessionHeader />', `# ${title} {#session-title}`)
            src = src.replace('<CourseSessionMaterials />', sessionResources(session, language, pdfMode).map(item => `- [${item.label}](${item.link})`).join('\n'))
            if (resource?.hasPdf) {
              const downloads = sessionResources(session, language, pdfMode, localPdfFiles).find(item => item.key === resource.key)?.downloads || []
              const readerHeading = localPdfPreview || (releasePdfPreview && session.status === 'approved')
                ? `## ${course.pdf.reader} {#pdf-reader}\n\n` : ''
              src = src.replace('<CoursePdfResource />', downloads.length
                ? `${readerHeading}## ${course.pdf.downloads} {#pdf-downloads}\n\n${downloads.map(item => `- [${item.label} PDF](${courseAssetLink(item.link)})`).join('\n')}`
                : course.pdf.unavailable)
            }
          }
          if (src.includes('<CourseTeam')) {
            const text = course.team
            const team = courseTeamFor(language)
            const sections = [
              ['instructor', text.instructor, [team.instructor]],
              ['head-ta', text.headTA, [team.headTA]],
              ['teaching-assistants', text.assistants, team.assistants]
            ] as const
            return md.render(src.replace('<CourseTeam />', sections.map(([id, heading, people]) =>
              `## ${heading} {#${id}}\n\n${people.map(person => `[${person.name}](${person.url})`).join('\n\n')}`
            ).join('\n\n')), env)
          }
          return md.render(src, env)
        },
        locales: {
          fa: {
            translations: {
              button: { buttonText: 'جست‌وجو', buttonAriaLabel: 'جست‌وجو در محتوای درس' },
              modal: {
                displayDetails: 'نمایش جزئیات', resetButtonTitle: 'پاک کردن جست‌وجو',
                backButtonTitle: 'بازگشت', noResultsText: 'نتیجه‌ای پیدا نشد',
                footer: {
                  selectText: 'انتخاب', selectKeyAriaLabel: 'کلید ورود',
                  navigateText: 'جابه‌جایی', navigateUpKeyAriaLabel: 'کلید بالا',
                  navigateDownKeyAriaLabel: 'کلید پایین', closeText: 'بستن', closeKeyAriaLabel: 'کلید گریز'
                }
              }
            }
          }
        }
      }
    }
  }
})
