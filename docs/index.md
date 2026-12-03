---
layout: home
markdownStyles: false
title: Chase Carty | Portfolio
description: UI/UX and frontend portfolio featuring Deep White Brand Studio and AI Career Atlas.
---

<script setup lang="ts">
import { withBase } from 'vitepress'

const deepWhite = 'https://chaseac-cpu.github.io/is117-brand-studio-cc/'
const work = withBase('/work.html')
const caseStudy = work + '#deep-white-brand-studio'
const atlas = withBase('/career-atlas.html')
const atlasSite = withBase('/atlas/')
const resume = withBase('/resume.html')
const about = withBase('/about.html')
const contact = withBase('/contact.html')
const media = (file: string) => withBase('/project-media/' + file)
</script>

<main class="portfolio-home">
  <header class="field-intro">
    <div>
      <p class="portfolio-eyebrow">Chase Carty · UI/UX &amp; frontend</p>
      <h1>I design and build responsive interfaces you can try.</h1>
    </div>
    <div class="field-intro__aside">
      <p class="portfolio-lede">NJIT Business and Information Systems, Class of 2028. Seeking UI/UX and frontend internships.</p>
      <div class="portfolio-actions">
        <a class="portfolio-button portfolio-button--primary" href="#selected-work">See work</a>
        <a class="portfolio-button" :href="resume">View Resume</a>
      </div>
    </div>
  </header>

  <section class="field-feature" aria-labelledby="deep-white-feature">
    <div class="field-feature__copy">
      <p class="portfolio-eyebrow">Featured case study · 2026</p>
      <h2 id="deep-white-feature">Deep White Brand Studio</h2>
      <p class="field-feature__summary">I designed two ways to shop the same product, from browsing to a simulated checkout.</p>
      <div class="portfolio-actions field-feature__actions">
        <a class="portfolio-button portfolio-button--primary" :href="caseStudy">Read the case study</a>
      </div>
    </div>
    <figure class="field-feature__figure">
      <a class="field-frame" :href="deepWhite" target="_self" aria-label="Open the live Deep White storefront">
        <picture>
          <source media="(max-width: 640px)" :srcset="media('deep-white-mobile.webp')" width="390" height="488" />
          <img :src="media('deep-white-home.webp')" alt="Deep White storefront with an editorial hero and shopping entry point" width="960" height="600" fetchpriority="high" decoding="async" />
        </picture>
      </a>
      <figcaption>
        <span>Concept storefront. Checkout is a simulation.</span>
        <a class="field-text-link" :href="deepWhite" target="_self">Open the live storefront <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true" focusable="false"><path d="M5 3h8v8M13 3 3 13" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
      </figcaption>
    </figure>
  </section>

  <section class="field-section" aria-labelledby="selected-work">
    <div class="field-section__heading">
      <div>
        <p class="portfolio-eyebrow">Project index · 01–02</p>
        <h2 id="selected-work" tabindex="-1">Selected work</h2>
      </div>
      <p>Two projects, with the screens and decisions behind each.</p>
    </div>
    <div class="field-grid">
      <article class="field-card">
        <a class="field-card__link" :href="caseStudy" aria-labelledby="deep-white-card-title" aria-describedby="deep-white-card-role">
          <div class="field-card__media">
            <img :src="media('deep-white-a.webp')" alt="" width="960" height="600" loading="lazy" decoding="async" />
          </div>
          <div class="field-card__copy">
            <p class="portfolio-eyebrow">01 · E-commerce · 2026</p>
            <h3 id="deep-white-card-title">Deep White Brand Studio</h3>
            <p>How can a shopper review an order without introducing real payments or collecting personal information?</p>
            <p id="deep-white-card-role" class="field-card__role">UI/UX design, frontend implementation, and interaction testing</p>
            <span class="field-card__action">Read the case study <svg viewBox="0 0 16 16" width="16" height="16" fill="none" aria-hidden="true" focusable="false"><path d="M3 8h10m-4-4 4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
          </div>
        </a>
      </article>
      <article class="field-card">
        <a class="field-card__link" :href="atlas" aria-labelledby="atlas-card-title" aria-describedby="atlas-card-role">
          <div class="field-card__media">
            <img :src="media('career-atlas.webp')" alt="" width="960" height="600" loading="lazy" decoding="async" />
          </div>
          <div class="field-card__copy">
            <p class="portfolio-eyebrow">02 · Career research website · 2026</p>
            <h3 id="atlas-card-title">AI Career Atlas</h3>
            <p>How can students tell which AI roles fit their stage when job titles don’t tell the whole story?</p>
            <p id="atlas-card-role" class="field-card__role">Information architecture, research synthesis, and filter design</p>
            <span class="field-card__action">Read the case study <svg viewBox="0 0 16 16" width="16" height="16" fill="none" aria-hidden="true" focusable="false"><path d="M3 8h10m-4-4 4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
          </div>
        </a>
        <div class="field-card__launch"><a class="field-text-link" :href="atlasSite" target="_self">Open the AI Career Atlas website</a></div>
      </article>
    </div>
  </section>

  <section class="field-proof" aria-labelledby="field-proof-heading">
    <h2 id="field-proof-heading">What you can inspect</h2>
    <ul>
      <li>Two storefront layouts and a working demo bag</li>
      <li>Filterable research across 22 documented job examples</li>
      <li>Case studies that distinguish tested behavior from open questions</li>
    </ul>
  </section>

  <section class="field-outro" aria-labelledby="field-outro-heading">
    <div>
      <p class="portfolio-eyebrow">About &amp; contact</p>
      <h2 id="field-outro-heading">I like knowing why an interface works.</h2>
      <p>I turn a design decision into something people can try, then check where the experience holds up and where it needs work.</p>
    </div>
    <div class="portfolio-actions">
      <a class="portfolio-button portfolio-button--primary" :href="contact">Get in touch</a>
      <a class="field-text-link" :href="about">About me</a>
    </div>
  </section>
</main>
