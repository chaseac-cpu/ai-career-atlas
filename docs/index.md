---
layout: home
markdownStyles: false
title: Chase Carty | Portfolio
description: Chase Carty connects business and technology to build tools people can use. Explore AI Career Atlas, Deep White Brand Studio, and Campus Marketplace.
---

<script setup lang="ts">
import { withBase } from 'vitepress'

const deepWhite = 'https://chaseac-cpu.github.io/is117-brand-studio-cc/'
const caseStudy = withBase('/work.html') + '#deep-white-brand-studio'
const atlas = withBase('/career-atlas.html')
const campus = withBase('/campus-marketplace.html')
const atlasSite = withBase('/atlas/')
const resume = withBase('/resume.html')
const about = withBase('/about.html')
const contact = withBase('/contact.html')
const media = (file: string) => withBase('/project-media/' + file)
</script>

<main class="portfolio-home hoboken-home">
  <div class="hoboken-scene" aria-hidden="true">
    <div class="hoboken-scene__view">
      <img class="hoboken-scene__image" :src="media('hoboken-skyline.webp')" :srcset="media('hoboken-skyline-640.webp') + ' 640w, ' + media('hoboken-skyline.webp') + ' 1280w'" sizes="100vw" width="1280" height="853" alt="" fetchpriority="high" decoding="async" />
    </div>
  </div>
  <header class="hoboken-hero">
    <div class="hoboken-wrap hoboken-hero__layout">
      <div class="hoboken-hero__copy">
        <p class="hoboken-kicker">Business information systems <span aria-hidden="true">/</span> NJIT</p>
        <h1>Chase <span>Carty</span></h1>
        <p class="hoboken-hero__pitch">I connect business and technology to build tools people can actually use. I’m looking for UI/UX and frontend internships.</p>
        <div class="portfolio-actions">
          <a class="portfolio-button portfolio-button--primary" href="#selected-work">View selected work <span aria-hidden="true">↓</span></a>
          <a class="portfolio-button" :href="resume">View Resume</a>
        </div>
      </div>
    </div>
  </header>
  <div class="hoboken-wrap hoboken-work">
    <section aria-labelledby="selected-work">
      <div class="hoboken-work__heading">
        <div>
          <p class="hoboken-kicker">Project index <span aria-hidden="true">/</span> 01–03</p>
          <h2 id="selected-work" tabindex="-1">Selected Work</h2>
        </div>
        <p>Three projects, with the decisions and working interfaces behind each.</p>
      </div>
      <div class="hoboken-grid">
        <article class="hoboken-card" aria-labelledby="atlas-card-title">
          <img :src="media('career-atlas.webp')" alt="" width="960" height="600" loading="lazy" decoding="async" />
          <div class="hoboken-card__body">
            <p class="hoboken-kicker">01 <span aria-hidden="true">/</span> Career research</p>
            <h3 id="atlas-card-title">AI Career Atlas</h3>
            <p>Job titles alone don’t tell students where to start. The Atlas lets them compare 22 real AI job examples by career stage.</p>
            <p class="hoboken-card__role">Research synthesis, information architecture, and filter design</p>
            <div class="hoboken-card__actions">
              <a :href="atlas" aria-label="Read case study: AI Career Atlas">Read case study <span aria-hidden="true">→</span></a>
              <a :href="atlasSite" target="_self" aria-label="Open website: AI Career Atlas">Open website <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </article>
        <article class="hoboken-card" aria-labelledby="deep-white-card-title">
          <picture>
            <source media="(max-width: 640px)" :srcset="media('deep-white-mobile.webp')" width="390" height="488" />
            <img :src="media('deep-white-home.webp')" alt="" width="960" height="600" loading="lazy" decoding="async" />
          </picture>
          <div class="hoboken-card__body">
            <p class="hoboken-kicker">02 <span aria-hidden="true">/</span> E-commerce</p>
            <h3 id="deep-white-card-title">Deep White Brand Studio</h3>
            <p>How do you test two ways to shop without taking payments? This concept storefront lets people browse and try a simulated checkout.</p>
            <p class="hoboken-card__role">UI/UX design, frontend implementation, and interaction testing</p>
            <div class="hoboken-card__actions">
              <a :href="caseStudy" aria-label="Read case study: Deep White Brand Studio">Read case study <span aria-hidden="true">→</span></a>
              <a :href="deepWhite" target="_self" aria-label="Open storefront: Deep White">Open storefront <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </article>
        <article class="hoboken-card" aria-labelledby="campus-card-title">
          <img :src="media('campus-listing-proof.webp')" alt="" width="960" height="600" loading="lazy" decoding="async" />
          <div class="hoboken-card__body">
            <p class="hoboken-kicker">03 <span aria-hidden="true">/</span> Team concept</p>
            <h3 id="campus-card-title">Campus Marketplace</h3>
            <p>Three ways to browse the same sample campus listings: a student publication, a search-first classifieds table, and a photo-led storefront.</p>
            <p class="hoboken-card__role">Seller-persona draft and illustrative listing design</p>
            <div class="hoboken-card__actions">
              <a :href="campus" aria-label="Explore project and editions: Campus Marketplace">Explore project <span aria-hidden="true">→</span></a>
            </div>
          </div>
        </article>
      </div>
    </section>
    <section class="hoboken-outro" aria-labelledby="hoboken-outro-heading">
      <div>
        <p class="hoboken-kicker">About &amp; contact</p>
        <h2 id="hoboken-outro-heading">Good design starts with a real problem.</h2>
        <p>I study Business and Information Systems at NJIT and turn research into interfaces people can try.</p>
      </div>
      <div class="portfolio-actions">
        <a class="portfolio-button portfolio-button--primary" :href="contact">Get in touch</a>
        <a class="portfolio-button" :href="about">About me</a>
      </div>
    </section>
    <p class="hoboken-credit">Skyline photography by <a href="https://www.pexels.com/photo/boats-in-port-of-new-york-city-usa-at-night-6439314/">Reynaldo #brigworkz Brigantty</a>.</p>
  </div>
</main>
