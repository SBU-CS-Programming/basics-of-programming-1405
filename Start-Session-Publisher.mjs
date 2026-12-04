import { spawnSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('.', import.meta.url))

try {
  if (Number(process.versions.node.split('.')[0]) < 24) {
    throw new Error('Install Node.js 24 or later and run this launcher again.')
  }
  const git = spawnSync('git', ['--version'], { cwd: root, stdio: 'ignore', windowsHide: true })
  if (git.status !== 0) throw new Error('Install Git and run this launcher again.')

  const dependencies = ['node_modules/typescript/bin/tsc', 'node_modules/vitepress/bin/vitepress.js']
  if (dependencies.some(file => !existsSync(join(root, file)))) {
    console.log('Installing project dependencies…')
    const npm = process.platform === 'win32'
      ? [process.env.ComSpec || 'cmd.exe', ['/d', '/c', 'npm', 'ci']]
      : ['npm', ['ci']]
    const install = spawnSync(npm[0], npm[1], { cwd: root, stdio: 'inherit' })
    if (install.error) throw install.error
    if (install.status !== 0) throw new Error('npm ci failed. See the output above and run the launcher again.')
  }

  const { launchPublisher } = await import('./scripts/session-publisher/server.mjs')
  await launchPublisher({ open: !process.argv.includes('--no-open') })
} catch (error) {
  console.error(error.message)
  process.exitCode = 1
}
