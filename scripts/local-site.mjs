// Local PDF testing uses a separate output directory; the production build stays release-only.
import { spawn } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const [command, ...args] = process.argv.slice(2)
if (!['dev', 'build', 'preview'].includes(command)) throw new Error('Expected dev, build, or preview')
const child = spawn(process.execPath, [fileURLToPath(new URL('../node_modules/vitepress/bin/vitepress.js', import.meta.url)), command, ...args], {
  cwd: fileURLToPath(new URL('../', import.meta.url)),
  env: { ...process.env, COURSE_LOCAL_PDFS: '1' }, stdio: 'inherit'
})
child.on('error', error => { console.error(error.message); process.exitCode = 1 })
child.on('exit', code => { process.exitCode = code ?? 1 })
