---
title: Campus Marketplace
description: Explore three design editions and an AI-assisted seller workflow proposal for a team campus marketplace concept.
---

<script setup>
import { withBase } from 'vitepress'
</script>

# Campus Marketplace

A team concept for buying and selling used items on campus. Each edition uses the same sample listings and gives visitors a different way to browse. No real sales, payments, or deliveries take place.

## Choose an edition

<ul class="campus-editions">
  <li>
    <h3>Student Publication</h3>
    <p>Browse a campus-newspaper layout that puts stories and listings on the same page.</p>
    <a class="portfolio-button" href="https://chaseac-cpu.github.io/campus-marketplace/marketplace/publication/" target="_self">Open Student Publication</a>
  </li>
  <li>
    <h3>Campus Classifieds</h3>
    <p>Search and filter sample listings in a compact table designed for quick comparison.</p>
    <a class="portfolio-button" href="https://chaseac-cpu.github.io/campus-marketplace/marketplace/classifieds/" target="_self">Open Campus Classifieds</a>
  </li>
  <li>
    <h3>Campus Storefront</h3>
    <p>Browse the same sample inventory in a visual catalog that leads with photos.</p>
    <a class="portfolio-button" href="https://chaseac-cpu.github.io/campus-marketplace/marketplace/storefront/" target="_self">Open Campus Storefront</a>
  </li>
</ul>

## My contribution: put condition and item details first

My assigned contribution covered seller research and listing details. The AI-assisted branch draft proposes a student-seller persona and a listing flow that requires item condition and a clear description before adding ratings. Ratings would wait until buyers and sellers have a real transaction history. This is a persona hypothesis, not an interview or evidence of student behavior.

The planned check was to submit a sample listing without a condition, confirm that the error keeps the other entries intact, then add a condition and verify the preview. That was a proposed check, not an observed user result. The three demos are separate from the seller-research branch.

<figure class="campus-proof">
  <img :src="withBase('/project-media/campus-listing-proof.webp')" alt="Illustrative listing form and preview showing condition and item details before ratings." width="960" height="600" loading="lazy" decoding="async" />
  <figcaption>Illustrative design note. This is not a screenshot from any of the three demos.</figcaption>
</figure>

[Read the seller-branch decision and planned check](https://github.com/vvm3-IT/campus-marketplace/blob/chase/ebay-seller-persona/docs/decisions.md#chase-contribution-d4-recommendation)

**IS117 team:** Chase Carty, Varnit Monga, and Jovan Fernandez.

[Back to selected work](./work.md)

<style scoped>
.campus-editions{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;list-style:none;margin:20px 0 32px;padding:0}
.campus-editions li{display:flex;flex-direction:column;align-items:flex-start;min-width:0;margin:0;padding:16px;border:1px solid var(--vp-c-divider);background:var(--vp-c-bg-soft)}
.campus-editions h3{margin:0;font-size:1.1rem}
.campus-editions p{margin:8px 0 14px}
.campus-editions a{margin-top:auto;white-space:normal;text-align:center;min-height:44px}
.campus-proof{margin:24px 0;border:1px solid var(--vp-c-divider)}
.campus-proof img{display:block;width:100%;height:auto}
.campus-proof figcaption{padding:12px 16px;background:var(--vp-c-bg-soft);color:var(--vp-c-text-2)}
@media(max-width:760px){.campus-editions{grid-template-columns:1fr}}
</style>
