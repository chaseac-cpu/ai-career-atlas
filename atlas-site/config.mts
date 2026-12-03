import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'AI Career Atlas',
  description: 'A field guide to real AI roles, job examples, and what to learn next.',
  base: '/ai-career-atlas/atlas/',
  themeConfig: {
    logo: '/compass.svg',
    siteTitle: 'AI Career Atlas',
    nav: [
      { text: 'Start here', link: '/opportunities/getting-started' },
      { text: 'Job examples', link: '/opportunities/' },
      { text: 'Role guides', link: '/roles/' },
      { text: 'Research', link: '/sources' }
    ],
    sidebar: [
      { text: 'Find your starting point', items: [
        { text: 'Beginner guide', link: '/opportunities/getting-started' },
        { text: 'Job examples', link: '/opportunities/' },
        { text: 'Internships', link: '/opportunities/internships' },
        { text: 'Entry level', link: '/opportunities/entry-level' },
        { text: 'Mid level', link: '/opportunities/mid-level' },
        { text: 'Senior & staff', link: '/opportunities/senior' },
        { text: 'Compare career levels', link: '/opportunities/levels' }
      ] },
      { text: 'Explore the field', items: [
        { text: 'Role guides', link: '/roles/' },
        { text: 'Career landscape', link: '/landscape' },
        { text: 'Emerging titles', link: '/opportunities/emerging-titles' },
        { text: 'Build a learning plan', link: '/learning-path' },
        { text: 'Portfolio exercises', link: '/portfolio' },
        { text: 'Sources & methodology', link: '/sources' },
        { text: 'Research worksheet', link: '/job-research' }
      ] }
    ],
    search: { provider: 'local' },
    footer: {
      message: 'Independent career research by Chase Carty. This is a dated snapshot, not a live jobs board.',
      copyright: 'Research reviewed November 5, 2026.'
    }
  }
})
