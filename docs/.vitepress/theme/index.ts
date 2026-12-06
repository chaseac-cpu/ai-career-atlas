import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import { withBase } from 'vitepress'
import PortfolioLayout from './PortfolioLayout.vue'
import './style.css'
import './shell.css'
import './hoboken.css'

export default {
  extends: DefaultTheme,
  Layout: PortfolioLayout,
  enhanceApp({ router, siteData }) {
    if (!import.meta.env.PROD || typeof window === 'undefined' || siteData.value.base !== '/ai-career-atlas/') return
    router.onBeforeRouteChange = (href) => {
      const url = new URL(href, window.location.href)
      const root = withBase('/')
      if (url.origin === window.location.origin && [root, root.slice(0, -1), root + 'index.html'].includes(url.pathname)) {
        // The homepage is standalone HTML, not a VitePress client route.
        window.location.assign(url.href)
        return false
      }
    }
  }
} satisfies Theme
