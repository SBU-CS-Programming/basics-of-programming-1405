# Contributing

Use this guide for content and code contributions. The [maintenance guide](docs/maintenance.md) covers architecture, dependencies, troubleshooting and publication.

## Set up and preview

Use Node.js 24 and npm 11. From the repository root:

```sh
npm ci
npm run docs:dev
```

Open the address printed by VitePress with the project base: `/basics-of-programming-1405/` for English, or `/basics-of-programming-1405/fa/` for Persian. Stop the server with Ctrl+C.

Build and inspect production output separately:

```sh
npm run docs:build
npm run docs:preview
```

Preview serves the last build; rebuild after changing source. A successful build does not establish that Release downloads or the public website are available.

## Add or edit learning content

Use the local Session Publisher to prepare and publish a session from a form. The guides cover setup, file names, Release uploads and the final checklist. [English](docs/session-publisher.md) · [فارسی](docs/session-publisher.fa.md)

The initial site has no published sessions. For a future approved session, add matching source pages under `sessions/` and `fa/sessions/`, then register the session in [`.vitepress/course.ts`](.vitepress/course.ts). Only registered session/resource pages enter the website.

1. Create English and Persian overview pages with the same stable slug and the heading structure below.
2. Add its `courseSessions` entry with a path such as `/sessions/<slug>`, translated title/summary, approved publication status and declared resources. Array order determines session numbering. Keep test or unapproved pages unregistered.
3. Keep `<CourseSessionHeader />` and `<CourseSessionMaterials />` in the overview. They supply shared titles, numbering and material links.
4. Create declared resource pages beneath the session's directory in both languages. Presentations, instructor slides and cheat sheets use PDF records. Workshop and weekly questions and solutions and session notes may use Markdown, PDF, or both. See the registry format in the [maintenance guide](docs/maintenance.md#pdfjs-and-production-metadata).
5. Check both routes, headings, links and search results.

| Resource | Page |
| --- | --- |
| Presentation, instructor material, cheat sheet | `presentation.md`, `instructor.md`, `cheat-sheet.md`, each using `<CoursePdfResource />`. |
| Workshop questions and solutions | `workshop.md`, `workshop-solutions.md`. |
| Weekly questions and solutions | `weekly-questions.md`, `weekly-solutions.md`. |
| Optional reading notes | `notes.md`, declared in the session's `notes` field. |

PDF pages reference authorized GitHub Release assets. Omit an unavailable translation instead of inventing a URL. Maintainers handle [Release preparation and URL verification](docs/maintenance.md#release-preparation-and-publication).

### Structure and educational quality

Start resource pages with `<CourseSessionHeader />` and a topic-specific introduction.

| Page type | Shared structure |
| --- | --- |
| Overview | H2 Main concepts / مفاهیم اصلی; H2 After studying / پس از مطالعه; H2 Materials / منابع. |
| Questions | H2 Questions / پرسش‌ها; numbered H3 questions with stable `q1`, `q2`, … IDs; H2 Review and compare / بازبینی و مقایسه. |
| Solutions | H2 Worked solutions / پاسخ‌های تشریحی; matching H3 question IDs; the same closing review section. |
| PDF-only page | Introduction and shared resource component for the reader and downloads. |
| Combined page | Markdown in the resource's usual structure, followed by `<CoursePdfResource />`. |

Preserve existing anchors, useful authored content and working routes. Verify C++ examples with representative and boundary inputs; install a C++ compiler only when needed for that work. Do not invent schedules, grading policies, future sessions or instructor commitments.

Navigation uses the course menu, session library, materials, breadcrumbs and page outline. Bottom Previous/Next cards are disabled; do not add a competing pager.

#### Mermaid diagrams

Use a fenced code block with the `mermaid` language for flowcharts and other Mermaid diagrams in Markdown resource pages. The site renders them as responsive SVG diagrams in both themes and locales, and keeps the source visible while rendering or if rendering fails. Write labels in the page language and review both themes and locales when changing a diagram.

## English, Persian and team data

English pages live at root and Persian counterparts use the same relative route under `fa/`. Keep meaning, heading hierarchy and resource links consistent, using natural Persian translations. Technical identifiers and URLs remain unchanged.

Use root-relative website links in lesson Markdown; VitePress supplies the project base. Use repository-relative links in contributor documentation. Persian layouts are RTL, while code remains LTR; isolate mixed-direction strings with markup such as `<bdi dir="ltr">C++</bdi>` where needed.

Maintain names and explicit surnames in `courseTeam` within `.vitepress/course.ts`. English views use English names, Persian views use Persian names, and each list is sorted independently by surname. Preserve verified profile URLs and separate Instructor/Head TA roles. Do not copy a second roster into components.

The README team section is generated from the same roster. Keep its boundary comments, run `node scripts/update-team-readme.mjs` after a roster change, then run `node scripts/update-team-readme.mjs --check`. The generator preserves the banner and content outside that section. See [README synchronization](docs/maintenance.md#readme-synchronization).

## Check your changes

```sh
npm run docs:typecheck
node scripts/check-course.mjs
node scripts/update-team-readme.mjs --check
npm run docs:build
git diff --check
```

| Check | Coverage |
| --- | --- |
| Type check | Strict shared/tooling TypeScript and maintenance-script JavaScript; not full semantic checking of Vue single-file components. |
| Course check | Session/resource structure, bilingual routes, heading/answer anchors, roster ordering, PDF metadata conventions and Mermaid fence rendering. |
| README check | The generated team section matches the canonical roster without rewriting it. |
| Build | Vue compilation, production bundling, page rendering and VitePress dead-link checks. |
| Diff check | Whitespace in tracked changes; review new files separately. |

There is no configured lint command. Report the exact command and error when a check fails. The [maintenance guide](docs/maintenance.md#validation-and-ci) explains production readiness and CI.

Review direct English/Persian routes, navigation, search, footer links and language switching. For UI changes, inspect desktop/mobile, both themes, RTL, long labels, keyboard access, focus visibility and reduced-motion behavior. For reader changes, verify authorized Release downloads, text selection, page/zoom controls, language selection, failure recovery and fullscreen.

## Pull requests, security and rights

Keep changes focused and preserve other contributors' work. Explain the problem, resulting behavior and actual validation results; include screenshots when they help assess visual changes. Review both languages before requesting review.

Reuse existing components and theme variables. Preserve readable contrast, accessible labels and usable hit areas. Do not hide errors with type suppressions or change dependency versions merely to bypass an unrelated failure.

Never include credentials, private keys, secret-bearing environment files, personal logs, workstation paths or unnecessary generated artifacts. Review image/PDF metadata as well as visible text. Report suspected credential exposure privately without reproducing the value in a public issue; removing a file does not erase historical exposure.

Preserve the [MIT license](LICENSE), [font license](public/fonts/vazirmatn/OFL.txt) and applicable third-party notices. Confirm attribution, distribution rights and solution-release timing before publication. A content contribution does not authorize publishing restricted materials, assessments or Release assets.

Update the relevant guide when commands, routes or workflows change. Keep contributor instructions here and operational detail in [docs/maintenance.md](docs/maintenance.md).
