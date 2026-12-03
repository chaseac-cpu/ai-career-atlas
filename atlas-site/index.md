---
layout: home
description: Compare real AI jobs, explore role families, and find a practical place to start.
---

<script setup>
import { withBase } from 'vitepress'
</script>

<main class="atlas-launch">
  <header class="atlas-hero">
    <div>
      <p class="atlas-kicker">AI Career Atlas · Career field guide</p>
      <h1>Find your place in AI.</h1>
      <p class="atlas-lede">See what AI jobs actually involve, compare roles by experience level, and find a practical way to build the skills they ask for.</p>
      <div class="atlas-actions">
        <a class="atlas-main-action" :href="withBase('/opportunities/')">Browse job examples</a>
        <a :href="withBase('/opportunities/getting-started.html')">Start as a student</a>
      </div>
    </div>
    <aside class="atlas-brief" aria-labelledby="atlas-brief-title">
      <p class="atlas-kicker">Research snapshot</p>
      <h2 id="atlas-brief-title">Compare actual work, not just titles.</h2>
      <dl>
        <div><dt>U.S. job examples</dt><dd>22</dd></div>
        <div><dt>Employers</dt><dd>18</dd></div>
      </dl>
      <p>Reviewed November 5, 2026. Examples are for research, not a list of current openings.</p>
    </aside>
  </header>

  <section class="atlas-paths" aria-labelledby="atlas-paths">
    <h2 id="atlas-paths">Pick a path</h2>
    <ul>
      <li><a :href="withBase('/roles/')"><strong>Explore AI roles</strong><span>Compare engineering, evaluation, product, and more.</span></a></li>
      <li><a :href="withBase('/learning-path.html')"><strong>Build a learning plan</strong><span>Turn a role into a practical project and an evidence checklist.</span></a></li>
      <li><a :href="withBase('/sources.html')"><strong>Check the sources</strong><span>See what comes from employers, and what’s interpretation.</span></a></li>
    </ul>
  </section>
</main>
