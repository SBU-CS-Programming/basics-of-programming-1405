// VitePress 1.6.4 bundles anchor.Token as a self-reference. Alias the existing
// Token declaration without changing runtime code or skipping declaration checks.
// Recheck this repair when upgrading VitePress; unexpected declarations fail loudly.
import assert from 'node:assert/strict'
import { readFile, writeFile } from 'node:fs/promises'

const file = new URL('../node_modules/vitepress/dist/node/index.d.ts', import.meta.url)
const source = await readFile(file, 'utf8')
const newline = source.includes('\r\n') ? '\r\n' : '\n'
const before = ['declare namespace anchor {', '  export type Token = Token', ''].join(newline)
const after = ['type AnchorToken = Token', '', 'declare namespace anchor {', '  export type Token = AnchorToken', ''].join(newline)

if (!source.includes(after)) {
  assert.equal(source.split(before).length, 2, 'VitePress declarations changed; review scripts/fix-vitepress-types.mjs before continuing.')
  await writeFile(file, source.replace(before, after))
}
