# Maintenance and operations

This guide covers the technical structure and publication workflow. For day-to-day content changes, setup and review expectations, use [CONTRIBUTING.md](../CONTRIBUTING.md). The public introduction is [README.md](../README.md).

## Architecture and responsibilities

VitePress uses the repository root as its content source and extends the default theme. This handbook, README and CONTRIBUTING are excluded by `srcExclude`. Session pages enter discovery only when declared in `courseSessions`; other files beneath the two session trees remain excluded. Preserve exclusions when reorganizing files.

| Source | Responsibility |
| --- | --- |
| [`.vitepress/course.ts`](../.vitepress/course.ts) | Course identity/base, translations, roster, ordered sessions, resource formats, PDF records and URL helpers. |
| [`.vitepress/config.mts`](../.vitepress/config.mts) | Locale configuration, derived navigation/sidebar, titles, search rendering, source exclusions and build hooks. |
| [`.vitepress/theme/index.ts`](../.vitepress/theme/index.ts) | Extend the default theme without its bundled fonts and register shared components. |
| [CourseLayout.vue](../.vitepress/theme/CourseLayout.vue), [CourseHeader.vue](../.vitepress/theme/CourseHeader.vue) | VitePress content/sidebar scaffold, navigation controls, focus handling and translated accessibility labels. |
| [CourseHome.vue](../.vitepress/theme/CourseHome.vue), [CourseSessions.vue](../.vitepress/theme/CourseSessions.vue) | Homepage and ordered session library. |
| [CourseIdentity.vue](../.vitepress/theme/CourseIdentity.vue), [CourseFooter.vue](../.vitepress/theme/CourseFooter.vue), [CourseTeam.vue](../.vitepress/theme/CourseTeam.vue) | Shared identity, localized credits and role-separated roster. |
| [CourseSessionHeader.vue](../.vitepress/theme/CourseSessionHeader.vue), [CourseSessionMaterials.vue](../.vitepress/theme/CourseSessionMaterials.vue) | Session/resource headings, numbering, breadcrumbs and available-material links. |
| [`.vitepress/session-pages.ts`](../.vitepress/session-pages.ts) | Exclude unregistered session files from discovery, including when test pages are present in the checkout. |
| [`.vitepress/mermaid.ts`](../.vitepress/mermaid.ts) | Markdown fence adapter that turns `mermaid` blocks into the shared diagram component without Shiki. |
| [CourseMermaid.vue](../.vitepress/theme/CourseMermaid.vue), [`theme/mermaid.ts`](../.vitepress/theme/mermaid.ts), [`theme/mermaid.css`](../.vitepress/theme/mermaid.css) | Lazy Mermaid rendering, theme/locale updates, source fallback and diagram styling. |
| `sessions/`, `fa/sessions/` (future approved content) | Paired lesson bodies and resource pages; the initial changeset contains neither tree. |
| [`public/`](../public/) | Brand assets, self-hosted Vazirmatn font and notices; every file is copied to site output. Keep brand images sized for their rendered dimensions so they remain small on every page. |
| [`examples/`](../examples/) | Small C++ examples included in Markdown. |
| [`scripts/`](../scripts/), [`tsconfig.json`](../tsconfig.json) | Maintenance commands and strict tooling checks. |
| [`.github/workflows/site.yml`](../.github/workflows/site.yml) | CI checks and gated Pages artifact/deployment jobs. |

### Metadata, routes and search

`courseSessions` is the explicit publication registry. It is empty for the initial deployment, so the homepage and schedule display a localized no-sessions message. Register a session only with its complete paired overview/resource pages. Unregistered files are excluded from page discovery and search; missing registered pages fail validation. `courseSessions` order determines visible numbering and sidebar order. Stable session paths must survive reordering. `coursePath` adds the language prefix, `sessionPage` resolves a page's session/resource context, and `sessionResources` derives material links. `transformPageData` supplies session titles/descriptions from the same metadata.

English routes start at `/`; Persian counterparts start at `/fa/`. `courseBase` is `/basics-of-programming-1405/`. Vue links use the established `coursePath`, `courseAssetLink` and VitePress `withBase` helpers as appropriate; avoid applying the base twice. The global `titleTemplate: false` prevents duplicated title suffixes.

The search renderer expands shared homepage/session/team components into searchable text. It indexes website text rather than PDF contents. Keep search destination anchors aligned with rendered component headings, especially `instructor`, `head-ta`, `teaching-assistants`, `pdf-reader` and `pdf-downloads`.

Navigation uses the course menu, session library, materials, breadcrumbs and outline. Both locale document footers disable Previous/Next, and the page transform drops obsolete pager overrides. Preserve that design when changing discovery or metadata.

The canonical roster uses `name.en/fa`, `surname.en/fa` and existing public profile URLs. `courseTeamFor(language)` independently sorts a copy with `Intl.Collator`; it must not mutate the source list. Instructor and Head TA remain separate. Contributor-facing naming rules are in [CONTRIBUTING](../CONTRIBUTING.md#english-persian-and-team-data).

## Development and production commands

| Command | Purpose |
| --- | --- |
| `npm ci` | Install the committed lockfile and run the guarded declaration repair. |
| `npm run docs:dev` | Start VitePress development with live source updates; use the printed address and project base. |
| `npm run docs:build` | Build production pages and assets in `.vitepress/dist/`. |
| `npm run docs:preview` | Serve the last production build for inspection; it does not rebuild. |

Use the production build/preview to assess Release URL behavior. Development-server success does not establish production readiness. Rebuild after metadata changes, inspect direct English/Persian routes and confirm the actual artifact before publication. Do not deploy a repository-wide archive or change artifact paths to bypass a failing check.

## Mermaid diagrams

`mermaidMarkdown` in [`.vitepress/mermaid.ts`](../.vitepress/mermaid.ts) wraps VitePress's fence renderer. Fenced `mermaid` blocks become `<CourseMermaid source="…" />` with the source URI-encoded; all other fences continue through VitePress and Shiki. The component renders a localized accessible figure, shows the source while loading or after a rendering error, and dynamically imports Mermaid only on pages that contain a diagram. Renders are queued because Mermaid mutates shared DOM state. Re-renders follow VitePress `isDark` and locale changes, read palette and font tokens from the active CSS variables, and use `securityLevel: 'strict'` with `suppressErrorRendering: true`. Invalid diagram syntax displays the fallback instead of failing the build.

## PDF.js and production metadata

| Source | Responsibility |
| --- | --- |
| [CoursePdfResource.vue](../.vitepress/theme/CoursePdfResource.vue) | Resolve available versions, prefer the page language, expose downloads and render an unavailable message when no version exists. |
| [CoursePdfLanguageSelect.vue](../.vitepress/theme/CoursePdfLanguageSelect.vue) | Keyboard/pointer language selection and popup dismissal. |
| [CoursePdfViewer.vue](../.vitepress/theme/CoursePdfViewer.vue) | PDF.js generic build canvas/text rendering, range-request loading with `disableStream`/`disableAutoFetch`, loading progress, page/zoom/fit controls, fullscreen, errors and cleanup. |
| [`.vitepress/pdfjs-assets.ts`](../.vitepress/pdfjs-assets.ts) | Package CMaps, standard fonts, decoders and licensing assets with the site. |
| [`pdf-viewer.css`](../.vitepress/theme/pdf-viewer.css) | Scoped reader, popup and text-layer styling. |

The reader dynamically imports PDF.js and bundles its worker with Vite. Canvas resolution is bounded for high-density/mobile screens; a separate text layer supports selection. Render/document version checks discard stale asynchronous work, and teardown cancels rendering and removes observers/listeners. The viewer disables streaming and background auto-fetching so GitHub Pages byte-range requests load only the chunks needed for the requested pages; servers without byte ranges fall back to a regular download. Loading progress is announced in the localized status line. Preserve these protections when changing language selection, resize behavior or navigation. Keep original-file links available when rendering fails.

PDF.js assets are served from the site rather than a viewer CDN. Keep the worker/API versions aligned and distribute the full PDF.js license together with CMap/font/decoder notices. A dependency update must verify text-layer CSS compatibility, rendering, selection, errors, downloads, fullscreen and rapid resource changes.

All eight resource keys accept PDFs. The PDF-only categories `presentation`, `instructor` and `cheat-sheet` store language records directly as `{ en: { file, release? }, fa: { file, release? } }`. Workshop and weekly questions and solutions store their values in `materials`. Session notes use the top-level `notes` field. These five resources accept `true` for Markdown, `{ pdf: languageRecords }` for PDF, or `{ pdf: languageRecords, markdown: true }` for both. For a PDF-only page, use a short description and the shared reader. Place `<CoursePdfResource />` after the Markdown body for combined pages.

Supply each available language only. Use the versioned basename in `file` and the exact verified asset URL from the `course-materials-1405` Release in `release`. The filename pattern is `cpp-1405-1406-<session-slug>-<resource-key>-<en|fa>[-experimental]-v<number>.pdf`.

Download links use the configured `release` URLs. For the PDF.js reader, the publishing build downloads the approved PDFs into `materials/release/` in the Pages artifact so the browser can read them from the site origin. Downloads run concurrently with bounded workers and duplicate URLs are fetched once. Keep PDF binaries out of the Git tree and `public/`. Missing Release URLs produce unavailable-resource messages.

## Dependencies and type checking

The current toolchain uses Node.js 24/npm 11, VitePress 1.6.4, TypeScript 5.9.3, PDF.js 6.2.108 and Mermaid 11.17.2. [package.json](../package.json) defines commands and direct requirements; [package-lock.json](../package-lock.json) records exact resolutions/integrities. Use `npm ci` for reproducibility and review both files for an intentional dependency change.

Keep upgrades focused and test their transitive changes. PDF.js 6.2.108 fixes GHSA-hq66-cqwq-w95j. An explicit npm override selects Vite 6.4.4 to replace VitePress 1.6.4's vulnerable Vite 5 dependency chain. The installed Vue plugin supports Vite 6; VitePress itself declares Vite 5, so retain this override only with successful type, build, runtime and clean-install verification. Review or remove it when VitePress adopts a patched dependency. Re-run `npm audit` when assessing a release; do not treat earlier audit results as permanently current.

[`scripts/fix-vitepress-types.mjs`](../scripts/fix-vitepress-types.mjs) repairs VitePress 1.6.4's self-referential `anchor.Token` declaration by introducing an alias for the existing token type. It runs during `postinstall` and `docs:typecheck`, is repeatable, and fails if the expected declaration shape changes. It modifies the installed declaration, not application runtime code. Reassess or remove it when upgrading VitePress.

`tsconfig.json` uses strict checking, `noEmit`, `allowJs`/`checkJs`, bundler module resolution and Node/browser types. Coverage includes `.vitepress/*.ts`, `.vitepress/*.mts` and `scripts/*.mjs`. It does not semantically check Vue single-file components; a build and browser checks remain necessary. Do not use `skipLibCheck`, broad exclusions or type suppressions to conceal a dependency mismatch.

## Troubleshooting

| Symptom | Investigation |
| --- | --- |
| npm cannot find its CLI | Check `node --version`, `npm --version` and the selected Node/npm installation. Repair the launcher/PATH separately; do not put personal installation paths in project files. |
| esbuild reports ancestor-directory access denial before loading config | Confirm the checkout and execution environment allow required reads. Preserve the exact command/error; this can be environmental rather than a source defect. Do not rewrite config or regenerate the lockfile as a workaround. |
| Declaration repair rejects its expected pattern | Inspect the installed VitePress version and declaration before changing the narrowly scoped repair. |
| Editor reports errors that the command-line checker does not | Select the repository's `node_modules/typescript` in the editor and restart its TypeScript service. |
| Preview shows stale content or a route returns 404 | Rebuild, confirm the printed base path and check the matching English/Persian filename/anchor. Keep `ignoreDeadLinks: false`. |
| A production PDF cannot be displayed | Verify the configured Release URL anonymously, follow redirects, inspect actual PDF content/type and test browser CORS. Test the original-file link and retry behavior. |
| PDF language popup looks like a code block | Avoid unrelated class names containing `language-`; VitePress code-block selectors match that substring. Preserve the existing scoped locale classes. |
| Large-chunk build warning | The PDF.js and Mermaid dependencies are dynamically imported and emitted as lazy chunks; inspect which page requests them and assess transfer size before changing splitting. Do not suppress warnings merely to make output appear clean. |

Keep theme changes scoped. Shared light/dark tokens, Shiki `github-light`/`github-dark` and comment contrast replacements control code appearance. The course sidebar retains its glass surface; the page outline has no enclosing surface. Preserve native navigation interactions and focus behavior.

## Validation and CI

| Command or check | Meaning |
| --- | --- |
| `npm run docs:typecheck` | Guarded declaration repair followed by strict tooling/script checking. |
| `node scripts/check-course.mjs` | Validate metadata, paired pages, formats, anchors, roster conventions and Mermaid fence rendering. |
| `node scripts/check-course.mjs --manifest` | Print planned asset destinations, explicitly unverified; performs no upload. |
| `node scripts/check-course.mjs --production` | Require approved sessions and configured Release URLs for every declared PDF; no remote availability test. An empty publication registry is valid. |
| `node scripts/update-team-readme.mjs --check` | Read-only check that the bounded README team section matches shared data. |
| `npm run docs:build` | Compile and check internal page links. Set `COURSE_RELEASE_PDFS=1` to enable the embedded reader and populate it from the approved Release assets. |
| `npm ls --all` / `npm audit` | Inspect dependency consistency / known advisories. |
| `node --check scripts/check-course.mjs` | Syntax-check the course validator without running it. |
| `node --check scripts/fix-vitepress-types.mjs` | Syntax-check the declaration repair without running it. |
| `git diff --check` | Check whitespace in tracked changes; separately review new files. |

There is no configured lint command. Validation, browser inspection and anonymous HTTP verification cover different risks; record failures and unrun checks accurately.

The workflow runs on pull requests/pushes targeting `main` and manual dispatch. Its build job uses Node 24, `npm ci`, type/content/README checks and a production build. Inspect each check's result before publication.

Artifact upload and deployment require `main`, a non-PR event and `PAGES_DEPLOY_ENABLED=true`. The publication path runs the production PDF readiness check before the build and enables `COURSE_RELEASE_PDFS`. Upload selects only `.vitepress/dist`. Deployment depends on the build job, uses the `github-pages` environment and has its own Pages/OIDC write permissions; default workflow permissions are `contents: read`. Inspect these gates after any workflow change. Do not enable publication merely to test a change.

### README synchronization

[`scripts/update-team-readme.mjs`](../scripts/update-team-readme.mjs) owns only the bounded `course-team:start` / `course-team:end` section. It preserves the README's banner, introduction and other sections, and refuses to operate if the markers are missing. Its generated headings and labels follow the README's existing presentation.

After editing the canonical roster, run `node scripts/update-team-readme.mjs` and review the result. CI runs `node scripts/update-team-readme.mjs --check`, which reports drift without writing. Keep these commands and the markers in sync when changing the documentation format.

## Session Publisher

The local Session Publisher prepares session pages and updates the registry from a bilingual form. From the repository root, start it with `node Start-Session-Publisher.mjs` or `npm run session:prepare`. A Windows launcher, a macOS launcher, and a Linux shell script run the same entry point. The form opens on `http://127.0.0.1:4179/`.

The released PDF files are uploaded in GitHub. The form verifies them, validates the course content, builds a preview, and publishes the reviewed session files from a separate checkout of `main`. Use the [English guide](session-publisher.md) or the [Persian guide](session-publisher.fa.md) for the walkthrough.

The form can also remove content. Clearing a published resource checkbox or enabling whole-session removal produces a plan with explicit deletions instead of only file additions/updates. The server scans the session folder in both locales, deletes those files in the temporary checkout, updates or removes the `courseSessions` entry (including removing the optional `notes` property when needed), stages additions, updates and deletions together with `git add -A`, and runs `check-course.mjs --production`, TypeScript and VitePress build before offering the commit. The commit message distinguishes session removal (`docs(sessions): remove <slug>`), resource removal (`docs(sessions): update <slug>`) and normal publication. Release binaries are never deleted by the form; only repository files and links are removed.

## Release preparation and publication

Use this sequence only with the required code-review and material-publication authorization:

1. Review and push approved code changes first. The initial site can be published with an empty session registry. For later materials, prepare paired pages but leave them unregistered until publication is approved and their required assets are verified.
2. Confirm attribution, distribution rights, assessment/solution timing and access restrictions for each PDF. Then upload the authorized assets to the repository's `course-materials-1405` GitHub Release. Code approval alone is not permission to distribute teaching material.
3. Verify every actual asset anonymously: follow redirects, check response status/type, inspect the correct PDF/language and test the intended browser download and reader/CORS behavior. Public Release assets are accessible independently of website links.
4. Register the approved session/pages and enter each verified `release` URL in `.vitepress/course.ts`. Use distinct versioned filenames for corrections and preserve approved earlier versions; never silently replace a published file.
5. Review and push the registration/URL-configuration change through the normal process. Run the content, production-readiness, README, type and build checks and resolve applicable security findings.
6. Inspect the fresh production artifact for intended pages/assets, preserved license notices, working base-prefixed links and absence of private notes, secrets, logs and development artifacts. Verify responsive/RTL, theme, keyboard and PDF behavior.
7. Enable the existing Pages publication gate only after separate deployment approval and verified readiness. Confirm the actual deployed English/Persian routes and downloads; do not infer a live URL solely from a successful build.

The workflow does not create Releases or upload their assets automatically. No upload command, credential or unverified download URL is required in these guides.

### Initial deployment scope

The initial publication registry declares no sessions or PDF downloads. The site provides English/Persian home, session library, learning guide and team pages; session libraries clearly state that no sessions have been published. No Release URLs are required for this initial scope, and no test session pages should be staged or published.

Repository access, GitHub Pages configuration and the eventual live URL must be verified on GitHub when deployment is separately authorized. Until then, the README makes no live-site claim. Configure the Pages source as GitHub Actions and enable the existing `PAGES_DEPLOY_ENABLED` variable only when authorized to publish. A successful staged-candidate build is evidence of local readiness, not proof that hosted deployment has occurred.

## Maintenance when architecture changes

Keep metadata helpers, page discovery, search anchors and documentation aligned. Check both languages after changing routes or shared components. Preserve source exclusions, the project base, dependency/license integrity and publication gates when changing build behavior.

Use focused changes, inspect the existing Git state and retain unique historical prose and useful fixtures. Establish direct, dynamic and configuration-based usage before proposing deletion. Update [CONTRIBUTING](../CONTRIBUTING.md) only for contributor-facing workflow changes and keep operational detail here.
