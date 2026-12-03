---
title: AI Career Atlas case study
---

<script setup>
import { withBase } from 'vitepress'
</script>

# AI Career Atlas

**A searchable field guide to AI roles for students and early-career applicants.**

A job title does not explain what you would do, what qualifies you, or what you can learn from it. I organized a research snapshot so someone can start with their career stage, inspect real examples, and see which claims come from employers versus portfolio guidance.

<div class="portfolio-actions">
  <a class="portfolio-button portfolio-button--primary" :href="withBase('/atlas/')" target="_self">Open the AI Career Atlas website</a>
  <a class="portfolio-button" :href="withBase('/atlas/opportunities/')" target="_self">Try the job example finder</a>
</div>

<figure class="atlas-case-figure">
  <img :src="withBase('/project-media/career-atlas.webp')" alt="AI job example finder with Internship or co-op selected, seven of 22 results, and a list of the matching roles." width="960" height="600" loading="lazy" decoding="async">
  <figcaption><strong>A smaller set to compare.</strong> Select Internships to narrow the research snapshot from 22 examples to seven without leaving the page.</figcaption>
</figure>

## My role and constraints

I shaped the information architecture, organized job examples, and documented the source and evidence boundaries. The project serves beginners who need a manageable starting point, not a comprehensive index or live job board. The checked corpus covers **22 U.S. examples from 18 employers**.

## Decision: let readers search by task, then narrow by stage

I paired a text search across titles, skills, employers, and locations with one stage filter. This lets someone start with a concept like evaluation without knowing which job title to search for. A live count makes the effect of a filter visible; an empty state gives the reader a way to recover. I kept the stage filter small rather than stacking many filters on a 22-item collection.

**Behavior checked:** Internships reduces the count from 22 to 7, a nonsense query yields a clear no-match state, and Reset returns to the full set. That checks the interface, not whether each posting is still open or whether applicants find the taxonomy intuitive.

## Decision: separate evidence from advice

Each example distinguishes what the employer described from an interpretation of role level or a suggested portfolio exercise. Dates make the snapshot boundary visible. This adds some detail to each entry, but it protects readers from mistaking an editorial suggestion for an employer requirement.

**Limits:** This is a dated sample rather than a representative market survey. It does not establish how common a role is, whether a role is open, or what compensation a specific applicant should expect.

[Back to selected work](./work.md)

<style scoped>
.atlas-case-figure{margin:24px 0;border:1px solid var(--vp-c-divider)}
.atlas-case-figure img{display:block;width:100%;height:auto;background:var(--vp-c-bg-soft)}
.atlas-case-figure figcaption{padding:12px 16px;color:var(--vp-c-text-1);background:var(--vp-c-bg-soft);line-height:1.5;font-size:.94rem}
</style>
