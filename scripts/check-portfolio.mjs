import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

const dist = new URL('../docs/.vitepress/dist/', import.meta.url)
const text = (path) => readFile(new URL(path, dist), 'utf8')

const [home, work, atlas, about, contact, resume, research, pdf] = await Promise.all([
  text('index.html'), text('work.html'), text('career-atlas.html'), text('about.html'),
  text('contact.html'), text('resume.html'), text('atlas/opportunities/index.html'),
  readFile(new URL('Chase-Carty-Resume.pdf', dist))
])

for (const page of [home, work, atlas, about, contact, resume]) {
  assert.match(page, /aria-label="Portfolio footer"/, 'Portfolio contact and resume footer')
}
assert.match(home, /href="\/ai-career-atlas\/work\.html#deep-white-brand-studio"/)
assert.match(work, /id="deep-white-brand-studio"/)
assert.match(home, /href="\/ai-career-atlas\/career-atlas\.html"/)
assert.match(atlas, /href="\/ai-career-atlas\/atlas\/" target="_self"/)
assert.match(home, /href="\/ai-career-atlas\/atlas\/" target="_self"/)
const launch = await text('atlas/index.html')
assert.match(launch, /<title>AI Career Atlas<\/title>/)
assert.match(launch, /href="\/ai-career-atlas\/atlas\/opportunities\/"/)
assert.doesNotMatch(launch, /Portfolio footer|\/resume\.html/)
assert.match(await text('opportunities/index.html'), /window\.location\.replace\(["']\/ai-career-atlas\/atlas\/opportunities\//)
assert.match(about, /href="[^"]*career-atlas\.html"/)
assert.match(contact, /Message me on LinkedIn/)
assert.match(home, /id="selected-work"/)
assert.match(home, /id="hoboken-outro-heading"/)
assert.doesNotMatch(home, /&lt;section class=&quot;hoboken/)
assert.match(home, /I connect business and technology to build tools people can actually use/)
assert.match(home, /<main class="portfolio-home hoboken-home"[^>]*><div class="hoboken-scene" aria-hidden="true"/)
assert.match(home, /<img class="hoboken-scene__image"[^>]*alt=""/)
assert.doesNotMatch(home, /hoboken-hero__art/)
assert.match(home, /project-media\/hoboken-skyline\.webp/)
for (const file of ['hoboken-skyline.webp', 'hoboken-skyline-640.webp']) {
  const webp = await readFile(new URL('project-media/' + file, dist))
  assert.equal(webp.toString('ascii', 8, 12), 'WEBP', file + ' is packaged as WebP')
}
assert.match(home, /project-media\/deep-white-home\.webp/)
assert.match(home, /project-media\/deep-white-mobile\.webp/)
assert.match(research, /Research reviewed November 5, 2026/)
assert.match(research, /Career stage/)
assert.match(resume, /Download Resume \(PDF\)/)
assert.doesNotMatch(resume, /Add your school|Add verified professional/)
assert.equal(pdf.subarray(0, 5).toString(), '%PDF-')
for (const [name, page] of Object.entries({ home, work, resume })) {
  const outside = page.match(/<a\b[^>]*href="https:\/\/chaseac-cpu\.github\.io\/is117-brand-studio-cc\/[^"]*"[^>]*>/g) || []
  assert.ok(outside.length, name + ' retains a storefront link')
  for (const a of outside) assert.match(a, /target="_self"/, name + ' loads the separate project normally')
}
console.log('Portfolio release checks passed: work, both case studies, contact, research, and Resume PDF.')
