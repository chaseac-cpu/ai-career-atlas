# Work

## Deep White Brand Studio

A browser-based A/B shopping experience for a fictional plain white T-shirt.

**My focus:** visual hierarchy, component and state behavior, responsive implementation, accessible interaction, persistence, and honest review evidence.

### The problem

A small brand needs to express identity and let a shopper choose, edit, review, and confirm an order without adding real payment or collecting unnecessary personal information.

### The implementation

- Version A uses a warm editorial layout with an editable bag.
- Version B uses a dark product showcase with direct checkout review.
- Both share the same product facts, identity, styling guidance, size and quantity state, and demo-order history.
- Local development uses SQLite; the static GitHub Pages version uses explicit browser storage.
- Modal bag, review, and confirmation states keep keyboard focus inside the dialog and restore focus when closed.

### Evidence

The project record reports 9 server tests and 25 Chromium cases passing in the latest recorded run. It also includes reload, duplicate-submit, rollback, lost-response, and order-history coverage. AI render review found no horizontal overflow at the inspected widths, but real classmate observations and the final preference remain pending.

- <a href="https://chaseac-cpu.github.io/is117-brand-studio-cc/" target="_self">Open the live storefront</a>
- <a href="https://chaseac-cpu.github.io/is117-brand-studio-cc/build.html#build-ab" target="_self">View the Build A/B study record</a>
- [View source and tests](https://github.com/chaseac-cpu/is117-brand-studio-cc)

### What I learned

A working interface is not the same as proven customer preference. Automated checks can verify specific behavior, while human observation is needed to understand hesitation, meaning, and usability. The next useful improvement is to run an uncoached classmate trial and revise the project based on actual feedback.

### Limitation and next step

The project does not claim market demand, physical product qualities, proven conversion, complete accessibility, or professional industry experience. The next implementation goal is to deepen API, database, validation, security, and failure-recovery work.
