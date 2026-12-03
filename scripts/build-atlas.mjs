import { copyFile, cp, mkdir, mkdtemp, readdir, rm, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'vitepress'

const root = fileURLToPath(new URL('../', import.meta.url))
const portfolioDist = join(root, 'docs/.vitepress/dist')
const stage = await mkdtemp(join(root, '.atlas-build-'))
const docs = join(root, 'docs')
const shell = join(root, 'atlas-site')
const stagedVitePress = join(stage, '.vitepress')
const researchDirs = ['data', 'opportunities', 'roles']
const researchPages = ['job-research.md', 'landscape.md', 'learning-path.md', 'portfolio.md', 'sources.md']

async function legacyRedirect(path) {
  const slug = path.replace(/index\.html$/, '')
  const target = '/ai-career-atlas/atlas/' + slug
  const legacyPath = join(portfolioDist, path)
  await mkdir(dirname(legacyPath), { recursive: true })
  await writeFile(legacyPath, `<!doctype html>
<html lang="en"><meta charset="UTF-8"><title>AI Career Atlas has moved</title>
<link rel="canonical" href="${target}">
<script>window.location.replace(${JSON.stringify(target)} + window.location.search + window.location.hash)</script>
<meta http-equiv="refresh" content="0;url=${target}">
<p>This page has moved to <a href="${target}">AI Career Atlas</a>.</p></html>\n`)
}

try {
  await mkdir(join(stagedVitePress, 'theme'), { recursive: true })
  await mkdir(join(stage, 'public'))
  await Promise.all([
    ...researchDirs.map(path => cp(join(docs, path), join(stage, path), { recursive: true })),
    ...researchPages.map(path => copyFile(join(docs, path), join(stage, path))),
    copyFile(join(shell, 'index.md'), join(stage, 'index.md')),
    copyFile(join(shell, 'config.mts'), join(stagedVitePress, 'config.mts')),
    copyFile(join(shell, 'theme/index.ts'), join(stagedVitePress, 'theme/index.ts')),
    copyFile(join(shell, 'theme/atlas.css'), join(stagedVitePress, 'theme/atlas.css')),
    copyFile(join(shell, 'theme/AtlasLayout.vue'), join(stagedVitePress, 'theme/AtlasLayout.vue')),
    copyFile(join(docs, '.vitepress/theme/shell.css'), join(stagedVitePress, 'theme/shell.css')),
    copyFile(join(docs, '.vitepress/theme/JobFinder.vue'), join(stagedVitePress, 'theme/JobFinder.vue')),
    copyFile(join(docs, 'public/compass.svg'), join(stage, 'public/compass.svg'))
  ])
  const atlasDist = resolve(portfolioDist, 'atlas')
  await build(stage, { outDir: atlasDist })
  await Promise.all(researchPages.map(path => legacyRedirect(path.replace(/\.md$/, '.html'))))
  for (const dir of ['opportunities', 'roles']) {
    for (const file of await readdir(join(atlasDist, dir))) {
      if (file.endsWith('.html')) await legacyRedirect(join(dir, file))
    }
  }
} finally {
  await rm(stage, { recursive: true, force: true })
}
