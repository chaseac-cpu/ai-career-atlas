import { defineConfig } from 'vitepress'
export default defineConfig({
  "title": "Chase Carty | Portfolio",
  "description": "Chase Carty's frontend, applied-AI, and digital project portfolio.",
  "base": "/ai-career-atlas/",
  "lastUpdated": true,
  "themeConfig": {
    "logo": "/compass.svg",
    "nav": [
      { "text": "Home", "link": "/" },
      { "text": "Work", "link": "/work" },
      { "text": "About", "link": "/about" },
      { "text": "Résumé", "link": "/resume" },
      { "text": "Contact", "link": "/contact" }
    ],
    "sidebar": [
      {
        "text": "Portfolio",
        "items": [
          { "text": "About Chase", "link": "/about" },
          { "text": "Selected work", "link": "/work" },
          { "text": "Résumé", "link": "/resume" },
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
    },
    "footer": {
      "message": "Independent research. Titles vary; read the responsibilities.",
      "copyright": "Research reviewed November 5, 2026."
    }
  }
})
