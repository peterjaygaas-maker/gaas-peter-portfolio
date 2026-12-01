# JSON-Driven Personal Portfolio Website

**Author:** Peter Jay Ga-as (`IT110-AIBR1`)  
**Course:** IT 110 – Final Project  
**Repository:** [https://github.com/peterjaygaas-maker/gaas-peter-portfolio](https://github.com/peterjaygaas-maker/gaas-peter-portfolio)  
**Live Website:** [https://peterjaygaas-maker.github.io/gaas-peter-portfolio/](https://peterjaygaas-maker.github.io/gaas-peter-portfolio/)

## Description

A responsive, Swiss-minimalist personal portfolio website built with vanilla HTML5, CSS3, and JavaScript. All portfolio content (personal profile, about details, skills, projects, education, contact links, and footer) is stored in `data/portfolio.json`, fetched dynamically via `fetch()`, and rendered into semantic HTML5 elements without any external frameworks.

## Technologies Used

- **HTML5** (semantic layout: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`)
- **CSS3** (Custom Properties, Flexbox, CSS Grid, responsive `@media` queries, glassmorphic cards)
- **JavaScript (ES6+)** (`fetch()`, `async/await`, `try/catch`, dynamic DOM rendering, `IntersectionObserver`)
- **JSON** (`data/portfolio.json` structured data source)
- **GitHub Pages** (static hosting)

## Features

- **Dynamic JSON Rendering:** Loads `data/portfolio.json` with `fetch()` + `response.ok` check, loading spinner, and retryable error state.
- **Data-Driven Extensibility:** Adding new projects, skills, education entries, or social links in `data/portfolio.json` updates the UI automatically on refresh.
- **Dark / Light Theme Toggle:** Persists user theme preference in `localStorage`.
- **Technology Project Filter:** Dynamically generates filter buttons from the projects' `technologies` arrays.
- **Project Preview Lightbox Modal:** Displays full project preview, description, tech stack, and repository link with keyboard `Escape` support.
- **Responsive Mobile Hamburger Menu & Scroll Spy:** Adapts cleanly across desktop, tablet, and mobile viewports with active section highlighting and a Back-to-Top button.

## Running Locally

Because browsers restrict `fetch()` over `file://`, serve the folder over HTTP:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000/` (or use VS Code's **Live Server** extension).

## Adding a Project (Data-Driven Test)

Add a new object to the `projects` array in `data/portfolio.json` and refresh the page. No changes to `index.html` or `js/script.js` are needed:

```json
{
  "title": "Project Title",
  "description": "Short project summary.",
  "image": "images/project1.jpg",
  "technologies": ["JavaScript", "HTML5"],
  "link": "https://github.com/peterjaygaas-maker/repo-name"
}
```

## Project Structure

```text
Ga-as_PeterJay_IT110-AIBR1/
├── index.html
├── README.md
├── data/
│   └── portfolio.json
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── profile.jpg
    ├── project1.jpg
    ├── project2.jpg
    └── project3.jpg
```

## Acknowledgments

- Minimalist Swiss-style layout and light/dark section inspiration adapted from [stephenavarraportfolio.vercel.app](https://stephenavarraportfolio.vercel.app/).
- Typography served via Google Fonts (`Inter` and `JetBrains Mono`) with system font fallbacks.
- Course specification: IT 110 – Final Project (JSON-Driven Personal Portfolio Website).
