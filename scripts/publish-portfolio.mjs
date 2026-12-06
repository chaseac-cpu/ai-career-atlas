import assert from 'node:assert/strict'
import { cp, readFile, writeFile } from 'node:fs/promises'

const src = new URL('../portfolio/', import.meta.url)
const output = new URL('../docs/.vitepress/dist/', import.meta.url)
const home = await readFile(new URL('after-dark.html', src), 'utf8')
const data = JSON.parse(home.match(/<script type="application\/json" id="content">([\s\S]*?)<\/script>/)[1])
assert.deepEqual(data.projects.map(({ id }) => id), ['deepwhite', 'atlas', 'campus'])
assert.deepEqual(data.projects.map(({ live }) => live), [
  'https://chaseac-cpu.github.io/is117-brand-studio-cc/',
  'https://chaseac-cpu.github.io/ai-career-atlas/atlas/',
  'https://chaseac-cpu.github.io/campus-marketplace/marketplace/storefront/',
])
assert.match(data.home, /id="about"/)
assert.match(home, /Read case study/)
assert.match(home, /Chase-Carty-Resume\.pdf/)
assert.doesNotMatch(home, /chatgpt\.site|127\.0\.0\.1/)
await cp(new URL('after-dark-licenses/', src), new URL('after-dark-licenses/', output), { recursive: true })
await writeFile(new URL('index.html', output), home)
console.log('Published After Dark at the portfolio root after verifying the legacy pages and standalone Atlas.')
