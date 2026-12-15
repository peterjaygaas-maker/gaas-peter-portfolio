# JSON-Driven Personal Portfolio Website

**Author:** Peter Jay Ga-as (`IT110-AIBR1`)  
**Course:** IT 110 – Final Project  
**Repository:** [https://github.com/peterjaygaas-maker/gaas-peter-portfolio](https://github.com/peterjaygaas-maker/gaas-peter-portfolio)  
**Live Website:** [https://peterjaygaas-maker.github.io/gaas-peter-portfolio/](https://peterjaygaas-maker.github.io/gaas-peter-portfolio/)

## Description

A simple, responsive personal portfolio built with vanilla HTML5, CSS3, and JavaScript. All portfolio content is stored in `data/portfolio.json`, loaded with `fetch()`, and displayed in semantic HTML elements. The interface uses system fonts, basic layouts, simple form controls, and direct links without frameworks or visual effects. Buttons use a consistent black-on-white style throughout.

## Technologies Used

- **HTML5:** Semantic page structure and accessible form labels
- **CSS3:** Flexbox, CSS Grid, custom properties, and responsive media queries
- **JavaScript:** `fetch()`, `async/await`, `try/catch`, and dynamic DOM rendering
- **JSON:** Portfolio content in `data/portfolio.json`
- **GitHub Pages:** Static hosting

## Features

- Loads profile, about, skills, projects, education, contact, and footer content from JSON
- Shows a plain loading message and a retry button if loading fails
- Provides a simple mobile navigation menu and active navigation links
- Consistent button styling (black background, white text) for all actions
- Links directly to project repositories, email, and social profiles
- Updates automatically when new JSON content is added

## Design Notes

- No animations, transitions, gradients, shadows, or glassmorphism
- No theme toggle, modals, or complex dialog interactions
- System fonts only (Arial/Helvetica/sans-serif)
- Simple bordered cards and basic button styles
- Project technology filter removed — all projects display in a simple list

## Running Locally

Because browsers restrict `fetch()` over `file://`, serve the folder over HTTP:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000/` (or use VS Code's **Live Server** extension).

## Adding a Project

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

Course specification: IT 110 – Final Project (JSON-Driven Personal Portfolio Website).
