# JSON-Driven Personal Portfolio Website

**Author:** Peter Jay Ga-as (`IT110-AIBR1`)  
**Course:** IT 110 – Final Project  
**Repository:** https://github.com/peterjaygaas-maker/gaas-peter-portfolio  
**Live Website:** https://peterjaygaas-maker.github.io/gaas-peter-portfolio/

## Description

A simple personal portfolio built with HTML5, CSS3, and JavaScript. All content comes from `data/portfolio.json` and loads with `fetch()`.

## Technologies

- HTML5, CSS3, JavaScript (vanilla)
- JSON data file
- GitHub Pages hosting

## Features

- Loads profile, about, skills, projects, education, contact from JSON
- Loading message with retry button
- Mobile navigation menu
- Black buttons for all actions
- Links to GitHub, email, Facebook
- Add projects by editing JSON only

## Run Locally

```bash
python3 -m http.server 8000
```

Open http://localhost:8000/

## Add a Project

Edit `data/portfolio.json` and add to the `projects` array:

```json
{
  "title": "Project Title",
  "description": "Short summary.",
  "image": "images/project1.jpg",
  "technologies": ["JavaScript", "HTML5"],
  "link": "https://github.com/peterjaygaas-maker/repo-name"
}
```

Refresh the page — no code changes needed.

## Project Structure

```
Ga-as_PeterJay_IT110-AIBR1/
├── index.html
├── README.md
├── data/portfolio.json
├── css/style.css
├── js/script.js
└── images/
```

## Notes

- No animations, no theme toggle, no modals
- System fonts only
- Simple borders and buttons
- All projects show in a list (no filter)