<script setup lang="ts">
import { useData, withBase } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import { computed, onBeforeUnmount, onMounted } from 'vue'

const { frontmatter, page } = useData()
const isPortfolio = computed(() => frontmatter.value.pageClass?.split(/\s+/).includes('portfolio-shell'))
const isResearch = computed(() => !isPortfolio.value && !page.value.isNotFound)
const inerted = new Set<HTMLElement>()
let observer: MutationObserver | undefined

function releaseBackground() {
  inerted.forEach((element) => { element.inert = false })
  inerted.clear()
}

function syncMenu() {
  const trigger = document.querySelector<HTMLButtonElement>('.VPNavBarHamburger')
  if (trigger?.getAttribute('aria-expanded') !== 'true') {
    releaseBackground()
    return
  }

  for (const element of document.querySelectorAll<HTMLElement>('#VPContent, .VPLocalNav, .VPSidebar, .atlas-shared-footer, .VPSkipLink')) {
    if (!element.inert) {
      element.inert = true
      inerted.add(element)
    }
  }
}

function dismissMenu(event: KeyboardEvent) {
  if (event.key !== 'Escape' || event.defaultPrevented) return
  // Local search is a separate overlay; let it handle Escape first.
  if (document.querySelector('#localsearch-input, .DocSearch-Modal')) return
  const trigger = document.querySelector<HTMLButtonElement>('.VPNavBarHamburger[aria-expanded="true"]')
  if (!trigger) return
  event.preventDefault()
  event.stopPropagation()
  trigger.click()
  trigger.focus({ preventScroll: true })
}

onMounted(() => {
  observer = new MutationObserver(syncMenu)
  // Detect the disclosure state and background replacements during route changes.
  const layout = document.querySelector('.Layout')
  if (layout) observer.observe(layout, { subtree: true, childList: true, attributes: true, attributeFilter: ['aria-expanded'] })
  syncMenu()
  window.addEventListener('keydown', dismissMenu, true)
})

onBeforeUnmount(() => {
  observer?.disconnect()
  releaseBackground()
  window.removeEventListener('keydown', dismissMenu, true)
})
</script>

<template>
  <DefaultTheme.Layout>
    <template #layout-bottom>
      <footer v-if="isPortfolio" class="atlas-shared-footer atlas-portfolio-footer">
        <div class="atlas-footer-inner">
          <p>Chase Carty <span>·</span> Design &amp; frontend</p>
          <nav aria-label="Portfolio footer">
            <a :href="withBase('/contact.html')">Contact</a>
            <a :href="withBase('/resume.html')">Resume</a>
          </nav>
        </div>
      </footer>
      <footer v-else-if="isResearch" class="atlas-shared-footer atlas-research-footer">
        <div class="atlas-footer-inner">
          <p>Independent research. Titles vary; read the responsibilities.</p>
          <p>Research reviewed November 5, 2026. <a :href="withBase('/sources.html')">Sources &amp; methodology</a></p>
        </div>
      </footer>
    </template>
  </DefaultTheme.Layout>
</template>
