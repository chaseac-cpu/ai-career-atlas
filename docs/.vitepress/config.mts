import { defineConfig } from 'vitepress'
import { portfolioDev } from './portfolio-dev.mts'
const atlasPages = ["job-research.md", "landscape.md", "learning-path.md", "portfolio.md", "sources.md", "opportunities/**", "roles/**"]
const portfolioPages = new Set([
  'index.md', 'work.md', 'career-atlas.md', 'campus-marketplace.md', 'about.md', 'resume.md', 'contact.md'
])

export default defineConfig({
  "title": "Chase Carty | Portfolio",
  "description": "Chase Carty's frontend, applied-AI, and digital project portfolio.",
  "base": "/ai-career-atlas/",
  "lastUpdated": true,
  srcExclude: atlasPages,
  vite: { plugins: [portfolioDev()] },
  transformPageData(page) {
    if (!portfolioPages.has(page.relativePath)) return
    Object.assign(page.frontmatter, {
      pageClass: [page.frontmatter.pageClass, 'portfolio-shell'].filter(Boolean).join(' '),
      sidebar: false,
      aside: false,
      outline: false,
      editLink: false,
      lastUpdated: false,
      prev: false,
      next: false
    })
    delete page.lastUpdated
  },
  "themeConfig": {
    "siteTitle": "Chase Carty",
    "nav": [
      { "text": "Home", "link": "/" },
      { "text": "Work", "link": "/work" },
      { "text": "About", "link": "/about" },
      { "text": "Resume", "link": "/resume" },
      { "text": "Contact", "link": "/contact" }
    ],
    "sidebar": [
      {
        "text": "Portfolio",
        "items": [
          { "text": "About Chase", "link": "/about" },
          { "text": "Selected work", "link": "/work" },
          { "text": "Resume", "link": "/resume" },
          { "text": "Contact", "link": "/contact" },
          { "text": "Implementation plan", "link": "/portfolio" }
        ]
      },
      {
        "text": "Supporting research",
        "items": [
          { "text": "Career landscape", "link": "/landscape" },
          { "text": "Career roles", "link": "/roles/" },
          { "text": "Job examples", "link": "/opportunities/" },
          { "text": "Sources & methodology", "link": "/sources" }
        ]
      }
    ],
    "search": {
      "provider": "local"
    },
    "socialLinks": [
      {
        "icon": "github",
        "link": "https://github.com/chaseac-cpu/ai-career-atlas"
      },
      {
        "icon": "linkedin",
        "link": "https://www.linkedin.com/in/chase-carty-2b6bb7306/"
      }
    ],
    "editLink": {
      "pattern": "https://github.com/chaseac-cpu/ai-career-atlas/edit/main/docs/:path"
    }
  }
})
