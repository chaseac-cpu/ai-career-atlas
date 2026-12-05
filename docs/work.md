---
title: Selected work
---

<script setup>
import { withBase } from 'vitepress'
</script>

# Selected work

Three projects that show how I design interfaces, build them, and document the decisions behind them.

<nav class="case-project-nav" aria-label="Selected projects">
  <a href="#deep-white-brand-studio"><strong>Deep White Brand Studio</strong><span>Storefront, shopping flows, and interface state</span></a>
  <a :href="withBase('/career-atlas.html')"><strong>AI Career Atlas</strong><span>Research, information architecture, and filters</span></a>
  <a :href="withBase('/campus-marketplace.html')"><strong>Campus Marketplace</strong><span>Team concept, seller workflow, and three design editions</span></a>
</nav>

## Deep White Brand Studio

**An A/B storefront for a fictional white T-shirt.** The challenge was to show a distinct brand and let shoppers choose, edit, and review a sample order without collecting real payment or unnecessary personal information.

<dl class="case-facts">
  <div><dt>My role</dt><dd>UI design, frontend implementation, and browser verification</dd></div>
  <div><dt>Team</dt><dd>Course project with AI-assisted implementation and testing</dd></div>
  <div><dt>Constraint</dt><dd>One fictional product, no payment or fulfillment</dd></div>
  <div><dt>Deliverable</dt><dd>Two shopping flows with shared identity and a simulated checkout</dd></div>
  <div><dt>Evidence</dt><dd>Published browser and server checks; no comparative user result</dd></div>
</dl>

<div class="portfolio-actions">
  <a class="portfolio-button portfolio-button--primary" href="https://chaseac-cpu.github.io/is117-brand-studio-cc/" target="_self">Try the live storefront</a>
  <a class="portfolio-button" href="https://github.com/chaseac-cpu/is117-brand-studio-cc">View source and tests</a>
</div>

### 01. Compare a bag-first path with direct review

I kept the product, sample price, size choices, and identity consistent so the comparison could focus on the path to review. Version A lets a shopper add to an editable bag. Version B replaces the current selection and goes directly to review. A leaves room to build and revise a bag; B removes a step for a shopper who already knows what they want. Both give the user a chance to review before confirming.

<div class="case-compare">
  <figure class="case-figure">
    <img :src="withBase('/project-media/deep-white-a.webp')" alt="Deep White Version A product controls showing the sample price, size and quantity choices, and the Add to demo bag button." width="960" height="600" loading="lazy" decoding="async">
    <figcaption><strong>Version A · Editable bag.</strong> The route starts with a product view and lets shoppers build or edit a bag before review.</figcaption>
  </figure>
  <figure class="case-figure">
    <img :src="withBase('/project-media/deep-white-b.webp')" alt="Deep White Version B product controls showing the same choices next to the product image and a Review demo order button." width="960" height="600" loading="lazy" decoding="async">
    <figcaption><strong>Version B · Direct review.</strong> The same product and controls lead to a review of the current selection.</figcaption>
  </figure>
</div>

### 02. Keep the shopper’s place when the interface changes

I separated the editable selection, review, and confirmation states so shoppers can tell what is saved and what is still only a draft. The hosted demo keeps its bag and demo order history in the current browser; the local version uses SQLite. The bag opens in a dialog without replacing the product page.

<figure class="case-figure case-figure--wide">
  <img :src="withBase('/project-media/deep-white-bag.webp')" alt="Open Deep White demo bag with two size M shirts, a $56 sample total, and quantity edit, remove, and review controls." width="960" height="600" loading="lazy" decoding="async">
  <figcaption><strong>Editable bag · Version A.</strong> Size, quantity, and sample total stay visible before the shopper chooses to review. The captured bag kept its $56 sample total after closing and reloading in browser-storage mode.</figcaption>
</figure>

### What the evidence shows

- The <a href="https://chaseac-cpu.github.io/is117-brand-studio-cc/build.html#build-ab" target="_self">published Build A/B record</a> reports 9 server tests and 25 Chromium cases. The [recorded test data](https://github.com/chaseac-cpu/is117-brand-studio-cc/blob/main/public/build-checks.json) reports demo orders recovered from history after reload in both versions and storage modes.
- The popup checks report keyboard focus containment, Escape/close, and focus restoration at 390 px and 1440 px. Those are specific behavior checks, not a claim of full accessibility.
- **No winner established.** Automated checks show the flows work under tested conditions. They do not show which layout shoppers prefer or which would convert better. An uncoached comparison with classmates is the next step.

<div class="portfolio-actions">
  <a class="portfolio-button" href="https://chaseac-cpu.github.io/is117-brand-studio-cc/build.html#build-ab" target="_self">Read the A/B test record</a>
  <a class="portfolio-button" :href="withBase('/career-atlas.html')">Next project: AI Career Atlas</a>
</div>

<style scoped>
.case-project-nav,.case-compare,.case-facts{display:grid;gap:16px;grid-template-columns:repeat(2,minmax(0,1fr));margin:24px 0}
.case-project-nav a,.case-facts div{background:var(--vp-c-bg-soft);border:1px solid var(--vp-c-divider);padding:16px}
.case-project-nav a{min-height:64px;color:var(--vp-c-text-1);text-decoration:none}
.case-project-nav a:hover strong{text-decoration:underline}
.case-project-nav span{display:block;font-size:.92rem;color:var(--vp-c-text-2);margin-top:4px}
.case-facts{grid-template-columns:repeat(auto-fit,minmax(min(100%,160px),1fr));gap:8px}
.case-facts dt{font-weight:700;color:var(--vp-c-brand-1)}
.case-facts dd{margin:4px 0 0}
.case-figure{margin:0;border:1px solid var(--vp-c-divider)}
.case-figure img{display:block;width:100%;height:auto;background:var(--vp-c-bg-soft)}
.case-figure figcaption{background:var(--vp-c-bg-soft);padding:12px 16px;color:var(--vp-c-text-1);line-height:1.5;font-size:.94rem}
.case-figure--wide{margin:24px 0}
@media(max-width:600px){.case-compare,.case-project-nav{grid-template-columns:1fr}}
</style>
