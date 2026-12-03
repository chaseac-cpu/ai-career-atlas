<script setup lang="ts">
import { onBeforeUnmount, onMounted } from 'vue'
import DefaultTheme from 'vitepress/theme'

const inerted = new Set<HTMLElement>()
let observer: MutationObserver | undefined

function releaseBackground() {
  inerted.forEach((element) => { element.inert = false })
  inerted.clear()
}
function syncMenu() {
  if (document.querySelector('.VPNavBarHamburger[aria-expanded="true"]') === null) {
    releaseBackground()
    return
  }
  document.querySelectorAll<HTMLElement>('#VPContent, .VPLocalNav, .VPSidebar, .VPFooter, .VPSkipLink').forEach((element) => {
    if (!element.inert) {
      element.inert = true
      inerted.add(element)
    }
  })
}
function dismissMenu(event: KeyboardEvent) {
  if (event.key !== 'Escape' || event.defaultPrevented || document.querySelector('#localsearch-input')) return
  const trigger = document.querySelector<HTMLButtonElement>('.VPNavBarHamburger[aria-expanded="true"]')
  if (!trigger) return
  event.preventDefault()
  trigger.click()
  trigger.focus({ preventScroll: true })
}
onMounted(() => {
  const layout = document.querySelector('.Layout')
  if (layout) {
    observer = new MutationObserver(syncMenu)
    observer.observe(layout, { subtree: true, childList: true, attributes: true, attributeFilter: ['aria-expanded'] })
  }
  window.addEventListener('keydown', dismissMenu, true)
  syncMenu()
})
onBeforeUnmount(() => {
  observer?.disconnect()
  releaseBackground()
  window.removeEventListener('keydown', dismissMenu, true)
})
</script>

<template>
  <DefaultTheme.Layout />
</template>
