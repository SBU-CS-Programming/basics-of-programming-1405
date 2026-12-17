import { execFile, spawn } from 'node:child_process'
import { createHash, randomUUID } from 'node:crypto'
import { createServer } from 'node:http'
import { mkdir, mkdtemp, readdir, readFile, realpath, rm, rmdir, symlink, unlink, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { promisify } from 'node:util'
import { assetUrl, buildPlan, courseFile, loadCourse, materials, releaseTag, removeRegistrySession, updateRegistry } from './content.mjs'
import { languages, pagePath, slugPattern } from './naming.mjs'
import { errorMessage, msg, PublisherError, translate } from './messages.mjs'

const toolDir = dirname(fileURLToPath(import.meta.url))
const repoDir = resolve(toolDir, '../..')
const repoPath = 'SBU-CS-Programming/basics-of-programming-1405'
const remote = 'https://github.com/' + repoPath + '.git'
const api = 'https://api.github.com/repos/' + repoPath
const releasePage = 'https://github.com/' + repoPath + '/releases/tag/' + releaseTag
const actionsPage = 'https://github.com/' + repoPath + '/actions/workflows/site.yml'
const pagesOrigin = 'https://sbu-cs-programming.github.io'
const appAddress = 'http://127.0.0.1:4179'
const appIdentifier = 'sbu-session-publisher-1405'
const exec = promisify(execFile)
const commitPattern = /^[\da-f]{40}$/
const gitEnv = { ...process.env, GIT_TERMINAL_PROMPT: '0', GIT_OPTIONAL_LOCKS: '0' }
const staticFiles = {
  '/': ['index.html', 'text/html; charset=utf-8'],
  '/app.css': ['app.css', 'text/css; charset=utf-8'],
  '/app.mjs': ['app.mjs', 'text/javascript; charset=utf-8'],
  '/messages.mjs': ['messages.mjs', 'text/javascript; charset=utf-8'],
  '/naming.mjs': ['naming.mjs', 'text/javascript; charset=utf-8'],
  '/formats.mjs': ['formats.mjs', 'text/javascript; charset=utf-8'],
  '/markdown.mjs': ['markdown.mjs', 'text/javascript; charset=utf-8'],
  '/cpp.png': ['../../public/brand/cpp-logo.png', 'image/png'],
  '/font.woff2': ['../../public/fonts/vazirmatn/Vazirmatn-Variable.woff2', 'font/woff2']
}
async function command(file, args, cwd, env = process.env) {
  try {
    const { stdout } = await exec(file, args, { cwd, env, windowsHide: true, timeout: 180_000, maxBuffer: 2 * 1024 * 1024 })
    return stdout
  } catch (error) {
    const log = [error.stderr, error.stdout].filter(Boolean).join('\n').trim()
    throw new Error(log ? log.slice(-3500) : error.message)
  }
}
function git(dir, ...args) {
  return command('git', args, dir, gitEnv)
}
function json(response, value, status = 200) {
  response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' })
  response.end(JSON.stringify(value))
}
function problem(response, message, status) {
  return json(response, { error: translate('fa', message), message }, status)
}
async function input(request) {
  const chunks = []
  let size = 0
  for await (const chunk of request) {
    size += chunk.length
    if (size > 2 * 1024 * 1024) throw new PublisherError('formTooLarge')
    chunks.push(chunk)
  }
  let value
  try {
    value = JSON.parse(Buffer.concat(chunks).toString('utf8'))
  } catch {
    throw new PublisherError('reloadForm')
  }
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new PublisherError('reloadForm')
  return value
}
async function releaseAssets() {
  const response = await fetch(api + '/releases/tags/' + releaseTag, { signal: AbortSignal.timeout(20_000) })
  if (!response.ok) throw new PublisherError('releaseReadFailed', { status: String(response.status) })
  const release = await response.json()
  return release.assets.filter(asset => asset.state === 'uploaded').map(asset => ({
    file: asset.name, size: asset.size, digest: asset.digest?.replace(/^sha256:/, '')
  }))
}
async function validateRelease(file, expected, inventory) {
  const attached = inventory.get(file)
  const canonical = assetUrl('https://github.com/' + repoPath.toLowerCase(), file)
  if (!attached || attached.size <= 1000 || expected.url !== canonical) throw new PublisherError('uploadPdf')
  if (expected.sha256 && attached.digest && expected.sha256 !== attached.digest) {
    throw new PublisherError('mismatchedPdf')
  }
  const fullCheck = expected.sha256 && !attached.digest
  const response = await fetch(expected.url, {
    signal: AbortSignal.timeout(45_000),
    headers: fullCheck ? {} : { Range: 'bytes=0-4' }
  })
  if (!response.ok || !response.body) throw new PublisherError('publicDownloadFailed')
  if (fullCheck) {
    const hash = createHash('sha256')
    let prefix = Buffer.alloc(0)
    for await (const chunk of response.body) {
      if (prefix.length < 5) prefix = Buffer.concat([prefix, chunk.subarray(0, 5 - prefix.length)])
      hash.update(chunk)
    }
    if (prefix.toString() !== '%PDF-' || hash.digest('hex') !== expected.sha256) {
      throw new PublisherError('publicPdfDiffers')
    }
    return
  }
  const reader = response.body.getReader()
  let header = Buffer.alloc(0)
  try {
    while (header.length < 5) {
      const chunk = await reader.read()
      if (chunk.done) break
      header = Buffer.concat([header, chunk.value.subarray(0, 5 - header.length)])
    }
    if (header.toString() !== '%PDF-') throw new PublisherError('invalidPublicPdf')
  } finally {
    await reader.cancel().catch(() => {})
  }
}

function openBrowser(url) {
  const platform = process.platform
  const child = platform === 'win32'
    ? spawn('rundll32.exe', ['url.dll,FileProtocolHandler', url], { detached: true, stdio: 'ignore' })
    : spawn(platform === 'darwin' ? 'open' : 'xdg-open', [url], { detached: true, stdio: 'ignore' })
  child.on('error', () => console.log('Open ' + url + ' in your browser.'))
  child.unref()
}

export async function startPublisher({ port = 4179, open = false } = {}) {
  const mkdirRoot = await mkdtemp(join(tmpdir(), 'bp-session-publisher-'))
  const scratch = await realpath(mkdirRoot)
  let snapshot
  let prepared
  const submissions = new Map()
  let locked = false
  let address
  let closing
  const owned = new Set()

  async function dispose(dir) {
    if (!dir || !owned.has(dir)) return
    // These directories are generated by this process, never a user's course checkout.
    const actual = await realpath(dir).catch(() => '')
    if (actual && dirname(actual) === scratch) {
      await unlink(join(actual, 'node_modules')).catch(() => {})
      await rm(actual, { recursive: true, force: true, maxRetries: 2 })
    }
    owned.delete(dir)
  }
  async function cleanSnapshot() {
    const dir = await mkdtemp(join(scratch, 'checkout-'))
    owned.add(dir)
    try {
      await git(repoDir, 'clone', '--depth', '1', '--no-tags', '--single-branch', '--branch', 'main', remote, dir)
      const base = (await git(dir, 'rev-parse', 'HEAD')).trim()
      const source = await readFile(join(dir, courseFile), 'utf8')
      const course = await loadCourse(source)
      return { dir, base, source, course }
    } catch (error) {
      await dispose(dir)
      throw error
    }
  }
  async function exclusive(work) {
    if (locked) throw new PublisherError('actionBusy')
    locked = true
    try { return await work() } finally { locked = false }
  }
  async function sessionFiles(root, slug) {
    const files = new Map()
    for (const prefix of ['', 'fa/']) {
      const base = prefix + 'sessions/'
      const overview = base + slug + '.md'
      const content = await readFile(join(root, overview), 'utf8').catch(error => {
        if (error.code !== 'ENOENT') throw error
      })
      if (content !== undefined) files.set(overview, content)
      const walk = async relative => {
        const entries = await readdir(join(root, relative), { withFileTypes: true }).catch(error => {
          if (error.code !== 'ENOENT') throw error
          return []
        })
        for (const entry of entries) {
          const path = relative + '/' + entry.name
          if (entry.isDirectory()) await walk(path)
          else if (entry.isFile()) files.set(path, await readFile(join(root, path), 'utf8'))
        }
      }
      await walk(base + slug)
    }
    return files
  }
  async function getState() {
    return exclusive(async () => {
      const fresh = await cleanSnapshot()
      await dispose(snapshot?.dir)
      snapshot = fresh
      let assets = []
      let releaseError = ''
      try { assets = await releaseAssets() } catch (error) { releaseError = errorMessage(error) }
      const { course, base } = fresh
      return { base, sessions: course.courseSessions, materials, assets, releaseError, releasePage, actionsPage }
    })
  }
  async function prepare(draft) {
    return exclusive(async () => {
      await dispose(prepared?.dir)
      prepared = undefined
      const candidate = await cleanSnapshot()
      try {
        if (candidate.base !== draft.base) {
          throw new PublisherError('draftStale')
        }
        const currentFiles = slugPattern.test(draft.slug) && draft.existing
          ? await sessionFiles(candidate.dir, draft.slug) : new Map()
        const plan = buildPlan(candidate.course, draft, currentFiles)
        const { checks, files, deletions = new Set() } = plan
        if (checks.some(check => !check.ok)) return { checks }
        const add = (label, detail, ok) => checks.push({ label: msg(label), detail, ok })
        if (plan.releases.size) {
          let assets
          try { assets = await releaseAssets() } catch (error) {
            add('releaseAccess', errorMessage(error), false)
            return { checks }
          }
          const byName = new Map(assets.map(asset => [asset.file, asset]))
          for (const [file, expected] of plan.releases) {
            try {
              await validateRelease(file, expected, byName)
              add('publicPdfCheck', file, true)
            } catch (error) {
              add('publicPdfCheck', msg('pdfCheckDetail', { file, detail: errorMessage(error) }), false)
            }
          }
        }
        if (checks.some(check => !check.ok)) return { checks }
        const registry = plan.mode === 'remove-session'
          ? removeRegistrySession(candidate.source, candidate.course.courseSessions, plan.previous.path)
          : updateRegistry(candidate.source, candidate.course.courseSessions, plan.next)
        if (registry !== candidate.source) files.set(courseFile, registry)
        if (!files.size && !deletions.size) return { checks, message: msg('noChanges') }
        for (const path of deletions) await rm(join(candidate.dir, path), { force: true })
        for (const [path, contents] of files) {
          const target = join(candidate.dir, path)
          await mkdir(dirname(target), { recursive: true })
          await writeFile(target, contents, 'utf8')
        }
        await symlink(join(repoDir, 'node_modules'), join(candidate.dir, 'node_modules'), process.platform === 'win32' ? 'junction' : 'dir')
        let validation = 'siteStructure'
        try {
          await command(process.execPath, ['scripts/check-course.mjs', '--production'], candidate.dir)
          add('siteStructure', msg('siteStructureOk'), true)
          validation = 'siteTypecheck'
          await command(process.execPath, ['node_modules/typescript/bin/tsc', '--project', 'tsconfig.json'], candidate.dir)
          add('siteTypecheck', msg('siteTypecheckOk'), true)
          validation = 'siteBuild'
          await command(process.execPath, ['node_modules/vitepress/bin/vitepress.js', 'build'], candidate.dir, {
            ...process.env, COURSE_RELEASE_PDFS: '0', COURSE_LOCAL_PDFS: '0'
          })
          add('siteBuild', msg('siteBuildOk'), true)
        } catch (error) {
          add(validation, errorMessage(error), false)
          return { checks }
        }
        const changedPaths = [...files.keys(), ...deletions]
        await git(candidate.dir, 'add', '-A', '--', ...changedPaths)
        await git(candidate.dir, 'diff', '--cached', '--check')
        const paths = (await git(candidate.dir, 'diff', '--cached', '--name-only', '-z')).split('\0').filter(Boolean)
        const allowed = new Set(changedPaths)
        if (paths.some(path => !allowed.has(path))) throw new PublisherError('unexpectedCommitPath')
        if (!paths.length) return { checks, message: msg('unchanged') }
        const id = randomUUID()
        const tree = (await git(candidate.dir, 'write-tree')).trim()
        const action = plan.mode === 'remove-session' ? 'removeSession' : deletions.size ? 'removeResources' : 'publish'
        prepared = { dir: candidate.dir, base: candidate.base, id, tree, paths, slug: draft.slug, title: (plan.next || plan.previous).title, action, deleted: [...deletions] }
        return { checks, id, paths, deleted: [...deletions], action, title: prepared.title, slug: draft.slug }
      } finally {
        if (prepared?.dir !== candidate.dir) await dispose(candidate.dir)
      }
    })
  }
  async function publish({ id }) {
    return exclusive(async () => {
      if (!prepared || id !== prepared.id) throw new PublisherError('prepareFirst')
      const plan = prepared
      const tip = (await git(plan.dir, 'ls-remote', 'origin', 'refs/heads/main')).trim().split(/\s+/)[0]
      if (plan.commit && tip === plan.commit) {
        submissions.set(plan.commit, { slug: plan.slug, action: plan.action })
        return { commit: plan.commit, actionsPage, action: plan.action }
      }
      if (tip !== plan.base) throw new PublisherError('branchChanged')
      if (!plan.commit) {
        const stagedTree = (await git(plan.dir, 'write-tree')).trim()
        if (stagedTree !== plan.tree) throw new PublisherError('stagedChanged')
        const commitMessage = plan.action === 'removeSession' ? 'docs(sessions): remove ' + plan.slug
          : plan.deleted?.length ? 'docs(sessions): update ' + plan.slug : 'docs(sessions): publish ' + plan.slug
        await git(plan.dir, 'commit', '-m', commitMessage)
        plan.commit = (await git(plan.dir, 'rev-parse', 'HEAD')).trim()
      }
      const committedTree = (await git(plan.dir, 'rev-parse', plan.commit + '^{tree}')).trim()
      if (committedTree !== plan.tree) throw new PublisherError('commitChanged')
      await git(plan.dir, 'push', 'origin', plan.commit + ':refs/heads/main')
      submissions.set(plan.commit, { slug: plan.slug, action: plan.action })
      return { commit: plan.commit, actionsPage, action: plan.action }
    })
  }
  async function deployment(sha) {
    if (!commitPattern.test(sha) || !submissions.has(sha)) throw new PublisherError('badDeployment')
    const submission = submissions.get(sha)
    const response = await fetch(api + '/actions/workflows/site.yml/runs?event=push&head_sha=' + sha + '&per_page=1', { signal: AbortSignal.timeout(15_000) })
    if (!response.ok) return { status: 'unknown', url: actionsPage }
    const run = (await response.json()).workflow_runs[0]
    if (!run) return { status: 'pending', url: actionsPage }
    if (run.status !== 'completed') return { status: 'pending', url: run.html_url }
    if (run.conclusion !== 'success') return { status: 'failed', url: run.html_url }
    const jobResponse = await fetch(api + '/actions/runs/' + run.id + '/jobs', { signal: AbortSignal.timeout(15_000) })
    if (!jobResponse.ok) return { status: 'unknown', url: run.html_url }
    const deploy = (await jobResponse.json()).jobs.find(job => job.name === 'Deploy approved site')
    if (deploy?.conclusion !== 'success') return { status: 'failed', url: run.html_url }
    // A removed session intentionally has no live page to probe; the deploy job is the source of truth.
    if (submission.action === 'removeSession') return { status: 'live', url: run.html_url, action: submission.action }
    const courseBase = snapshot?.course.courseBase || '/basics-of-programming-1405/'
    const en = pagesOrigin + courseBase + 'sessions/' + submission.slug + '.html'
    const fa = pagesOrigin + courseBase + 'fa/sessions/' + submission.slug + '.html'
    const pages = await Promise.all([fa, en].map(url => fetch(url, { method: 'HEAD', cache: 'no-store', signal: AbortSignal.timeout(15_000) })))
    return pages.every(page => page.ok)
      ? { status: 'live', url: run.html_url, fa, en, action: submission.action }
      : { status: 'pending', url: run.html_url }
  }

  const server = createServer(async (request, response) => {
    response.setHeader('Cache-Control', 'no-store')
    response.setHeader('X-Session-Publisher', appIdentifier)
    response.setHeader('X-Content-Type-Options', 'nosniff')
    response.setHeader('Content-Security-Policy', "default-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'")
    response.setHeader('Referrer-Policy', 'no-referrer')
    try {
      if (request.headers.host !== new URL(address).host) return problem(response, msg('badHost'), 403)
      const url = new URL(request.url, address)
      const isGet = request.method === 'GET'
      if (isGet && Object.hasOwn(staticFiles, url.pathname)) {
        const [file, type] = staticFiles[url.pathname]
        const data = await readFile(join(toolDir, file))
        response.writeHead(200, { 'Content-Type': type })
        return response.end(data)
      }
      if (isGet && url.pathname === '/api/state') return json(response, await getState())
      if (isGet && url.pathname === '/api/release') return json(response, await releaseAssets())
      if (isGet && url.pathname === '/api/deployment') return json(response, await deployment(url.searchParams.get('commit')))
      if (request.method === 'POST' && ['/api/prepare', '/api/publish', '/api/stop'].includes(url.pathname)) {
        if (request.headers.origin !== address || request.headers['content-type']?.split(';')[0] !== 'application/json') {
          return problem(response, msg('badOrigin'), 403)
        }
        const data = await input(request)
        if (url.pathname === '/api/stop') {
          if (locked) throw new PublisherError('closeWhileRunning')
          json(response, { stopped: true })
          close().catch(error => console.error(error.message))
          return
        }
        return json(response, url.pathname === '/api/prepare' ? await prepare(data) : await publish(data))
      }
      return problem(response, msg('notFound'), 404)
    } catch (error) {
      if (!response.headersSent) problem(response, errorMessage(error), 400)
    }
  })

  try {
    await new Promise((fulfill, reject) => {
      server.once('error', reject)
      server.listen(port, '127.0.0.1', fulfill)
    })
  } catch (error) {
    await rmdir(scratch).catch(() => {})
    throw error
  }
  address = 'http://127.0.0.1:' + server.address().port
  if (open) openBrowser(address)
  function close() {
    closing ??= (async () => {
      await new Promise(fulfill => server.close(fulfill))
      for (const dir of owned) await dispose(dir)
      await rmdir(scratch)
    })()
    return closing
  }
  return { address, close }
}

export async function launchPublisher({ open = true } = {}) {
  let publisher
  try {
    publisher = await startPublisher({ open })
  } catch (error) {
    if (error.code !== 'EADDRINUSE') throw error
    const active = await fetch(appAddress, { signal: AbortSignal.timeout(1500) }).catch(() => null)
    await active?.body?.cancel().catch(() => {})
    if (!active?.ok || active.headers.get('X-Session-Publisher') !== appIdentifier) throw error
    if (open) openBrowser(appAddress)
    console.log('Session Publisher is already running at ' + appAddress)
    return
  }

  console.log('Session Publisher: ' + publisher.address)
  function stop() {
    publisher.close().catch(error => {
      console.error(error.message)
      process.exitCode = 1
    })
  }
  process.once('SIGINT', stop)
  process.once('SIGTERM', stop)
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    await launchPublisher({ open: process.argv.includes('--open') })
  } catch (error) {
    console.error(error.message)
    process.exitCode = 1
  }
}
