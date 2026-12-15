# Personal Portfolio Website

**Author:** Peter Jay Ga-as (`IT110-AIBR1`)  
**Course:** IT 110 – Final Project  
**Repository:** [github.com/peterjaygaas-maker/gaas-peter-portfolio](https://github.com/peterjaygaas-maker/gaas-peter-portfolio)  
**Live Site:** [peterjaygaas-maker.github.io/gaas-peter-portfolio](https://peterjaygaas-maker.github.io/gaas-peter-portfolio/)

---

## About
JSON-driven personal portfolio for IT 110 final project. All content loads from `data/portfolio.json` — no hardcoded HTML. Edit JSON to update profile, skills, projects, education, or contact info.

## Sections
- **Home** — Name, role, tagline, profile image, CTA buttons
- **About Me** — Introduction, background, interests, goals
- **Skills** — 3 categories (Programming, Web/Mobile, Tools) with 3+ items each
- **Projects** — 3 projects with descriptions, tech stacks, GitHub links
- **Education** — 4 records (elementary → university)
- **Contact** — Email + GitHub + Facebook links

## Built With
- **HTML5** — Semantic structure (`header`, `nav`, `main`, `section`, `article`, `footer`)
- **CSS3** — Custom properties, CSS Grid, Flexbox, responsive breakpoints, dark mode
- **JavaScript (ES6+)** — `fetch()` + dynamic DOM rendering, `IntersectionObserver`, `localStorage`
- **GitHub Pages** — Static hosting

## Interactive Features (6)
1. **Hamburger Menu** — Mobile navigation with SVG icon toggle
2. **Active Nav on Scroll** — `IntersectionObserver` highlights current section
3. **Dark/Light Theme** — Persists in `localStorage`, respects system preference
4. **Project Filter** — Filter by technology (buttons generated from JSON)
5. **Quick Preview Modal** — Click project image or button for details
6. **Back-to-Top** — Appears after 300px scroll

## Data-Driven Test
Add a project object to `data/portfolio.json` → refresh → new project appears automatically (no HTML/JS changes needed).

---

*IT 110 – Final Project: JSON-Driven Personal Portfolio Website*