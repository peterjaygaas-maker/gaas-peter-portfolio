/* JSON-driven portfolio using vanilla JavaScript */

const DATA_URL = "data/portfolio.json";
let portfolioData = null;
let allTechnologies = [];

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initThemeToggle();
  initBackToTop();
  initProjectModal();
  document.getElementById("retry-btn").addEventListener("click", loadPortfolio);
  loadPortfolio();
});

/* ========== CORE DATA LOADING ========== */

async function loadPortfolio() {
  const loadingEl = document.getElementById("loading-state");
  const errorEl = document.getElementById("error-state");
  const errorMsgEl = document.getElementById("error-message");

  loadingEl.hidden = false;
  errorEl.hidden = true;

  try {
    const response = await fetch(DATA_URL);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: Could not load ${DATA_URL}`);
    }

    const data = await response.json();
    portfolioData = data;
    extractTechnologies(data.projects);
    renderAll(data);
    populateFilters();
    loadingEl.hidden = true;
  } catch (error) {
    console.error("Portfolio load failed:", error);
    loadingEl.hidden = true;
    errorMsgEl.textContent = `Failed to load portfolio data (${error.message}).`;
    errorEl.hidden = false;
  }
}

function extractTechnologies(projects) {
  const techSet = new Set();
  projects.forEach(project => {
    (project.technologies || []).forEach(tech => techSet.add(tech));
  });
  allTechnologies = Array.from(techSet).sort();
}

function renderAll(data) {
  const { personalInfo, socialLinks, skills, projects, education, footer } = data;

  document.title = `${personalInfo.fullName} | Portfolio`;
  document.getElementById("nav-brand").textContent = personalInfo.shortName || personalInfo.fullName;

  renderHero(personalInfo);
  renderAbout(personalInfo.about);
  renderSkills(skills);
  renderProjects(projects);
  renderEducation(education);
  renderContact(personalInfo, socialLinks);
  renderFooter(footer, personalInfo, socialLinks);

  const visibleIds = ["hero", "about", "skills", "projects", "education", "contact", "site-footer"];
  visibleIds.forEach((id) => {
    document.getElementById(id).hidden = false;
  });

  initActiveNavOnScroll();
}

/* ========== RENDER FUNCTIONS ========== */

function renderHero(info) {
  document.getElementById("hero-role").textContent = info.role;
  document.getElementById("hero-name").textContent = info.fullName;
  document.getElementById("hero-tagline").textContent = info.tagline;

  const img = document.getElementById("hero-image");
  img.src = info.profileImage;
  img.alt = info.profileAlt || `${info.fullName} profile photo`;

  const actionsEl = document.getElementById("hero-actions");
  actionsEl.replaceChildren();

  const primaryBtn = document.createElement("a");
  primaryBtn.href = info.ctaTarget || "#projects";
  primaryBtn.className = "btn primary-btn";
  primaryBtn.textContent = info.ctaText || "View Projects";

  const secondaryBtn = document.createElement("a");
  secondaryBtn.href = info.secondaryCtaTarget || "#contact";
  secondaryBtn.className = "btn secondary-btn";
  secondaryBtn.textContent = info.secondaryCtaText || "Contact Me";

  actionsEl.append(primaryBtn, secondaryBtn);
}

function renderAbout(about) {
  const container = document.getElementById("about-container");
  container.replaceChildren();

  const entries = [
    { title: "Introduction", text: about.intro },
    { title: "Background", text: about.background },
    { title: "Interests", text: about.interests },
    { title: "Goals", text: about.goals },
  ];

  entries.forEach((entry) => {
    const card = document.createElement("article");
    card.className = "about-card";

    const heading = document.createElement("h3");
    heading.textContent = entry.title;

    const body = document.createElement("p");
    body.textContent = entry.text;

    card.append(heading, body);
    container.appendChild(card);
  });
}

function renderSkills(skills) {
  const container = document.getElementById("skills-container");
  container.replaceChildren();

  skills.forEach((group) => {
    const card = document.createElement("article");
    card.className = "skill-card";

    const heading = document.createElement("h3");
    heading.textContent = group.category;

    const list = document.createElement("ul");
    list.className = "skill-list";

    group.items.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      list.appendChild(li);
    });

    card.append(heading, list);
    container.appendChild(card);
  });
}

function renderProjects(projects) {
  const container = document.getElementById("projects-container");
  container.replaceChildren();

  projects.forEach((project) => {
    const article = document.createElement("article");
    article.className = "project-card";
    article.dataset.technologies = (project.technologies || []).join(",");

    const img = document.createElement("img");
    img.src = project.image;
    img.alt = `${project.title} project screenshot`;
    img.className = "project-image";
    img.loading = "lazy";
    img.addEventListener("click", () => openModal(project));

    const info = document.createElement("div");
    info.className = "project-info";

    const title = document.createElement("h3");
    title.textContent = project.title;

    const description = document.createElement("p");
    description.className = "project-description";
    description.textContent = project.description;

    const technologies = document.createElement("p");
    technologies.className = "project-tech";
    technologies.textContent = `Technologies: ${(project.technologies || []).join(", ")}`;

    const repoLink = document.createElement("a");
    repoLink.href = project.link;
    repoLink.target = "_blank";
    repoLink.rel = "noopener noreferrer";
    repoLink.className = "btn primary-btn";
    repoLink.textContent = "View on GitHub";

    const previewBtn = document.createElement("button");
    previewBtn.type = "button";
    previewBtn.className = "btn secondary-btn";
    previewBtn.textContent = "Quick Preview";
    previewBtn.addEventListener("click", () => openModal(project));

    info.append(title, description, technologies, repoLink, previewBtn);
    article.append(img, info);
    container.appendChild(article);
  });
}

function renderEducation(educationList) {
  const container = document.getElementById("education-container");
  container.replaceChildren();

  educationList.forEach((education) => {
    const card = document.createElement("article");
    card.className = "education-card";

    const dates = document.createElement("span");
    dates.className = "education-dates";
    dates.textContent = education.dates;

    const program = document.createElement("h3");
    program.className = "education-program";
    program.textContent = education.program;

    const institution = document.createElement("p");
    institution.className = "education-institution";
    institution.textContent = education.institution;

    const location = document.createElement("p");
    location.className = "education-location";
    location.innerHTML = `${locationIcon()} ${education.location || ""}`;

    const description = document.createElement("p");
    description.className = "education-description";
    description.textContent = education.description;

    card.append(dates, program, institution, location, description);
    container.appendChild(card);
  });
}

function renderContact(info, socialLinks) {
  const container = document.getElementById("contact-container");
  container.replaceChildren();

  const infoColumn = document.createElement("div");
  infoColumn.className = "contact-info";

  const lead = document.createElement("p");
  lead.className = "contact-lead";
  lead.textContent = "Open to academic collaborations, internships, and software development opportunities.";

  const location = document.createElement("p");
  location.className = "contact-location";
  location.innerHTML = `${locationIcon()} Based in ${info.location}.`;

  const emailBtn = document.createElement("a");
  emailBtn.href = `mailto:${info.email}`;
  emailBtn.className = "btn primary-btn contact-email";
  emailBtn.innerHTML = `${mailIcon()} Email Me`;

  infoColumn.append(lead, location, emailBtn);

  const linksColumn = document.createElement("div");
  linksColumn.className = "contact-links";

  socialLinks.forEach((social) => {
    const link = document.createElement("a");
    link.href = social.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.className = "contact-link";
    
    let icon = "";
    if (social.platform === "GitHub") {
      icon = githubIcon();
    } else if (social.platform === "Facebook") {
      icon = facebookIcon();
    } else {
      icon = linkIcon();
    }
    
    link.innerHTML = `${icon} <span>${social.platform}: ${social.label}</span>`;
    linksColumn.appendChild(link);
  });

  container.append(infoColumn, linksColumn);
}

function renderFooter(footer, info, socialLinks) {
  document.getElementById("footer-brand").textContent =
    (footer && footer.brand) || info.shortName || info.fullName;
  document.getElementById("footer-copyright").textContent =
    (footer && footer.copyright) || `© ${new Date().getFullYear()} ${info.fullName}`;

  const socialContainer = document.getElementById("footer-social");
  if (socialContainer && socialLinks && socialLinks.length > 0) {
    socialContainer.innerHTML = "";
    socialLinks.forEach((social) => {
      const link = document.createElement("a");
      link.href = social.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.className = "footer-social-link";
      
      let icon = "";
      if (social.platform === "GitHub") {
        icon = githubIcon();
      } else if (social.platform === "Facebook") {
        icon = facebookIcon();
      } else {
        icon = linkIcon();
      }
      
      link.innerHTML = `${icon} ${social.label}`;
      socialContainer.appendChild(link);
    });
  }
}

/* ========== ICON HELPERS (inline SVGs) ========== */

function githubIcon() {
  return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>`;
}

function facebookIcon() {
  return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>`;
}

function mailIcon() {
  return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`;
}

function locationIcon() {
  return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`;
}

function linkIcon() {
  return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`;
}

/* ========== NAVIGATION ========== */

function initNavigation() {
  const navbar = document.getElementById("navbar");
  const menuButton = document.getElementById("menu-button");
  const navLinks = document.querySelectorAll(".nav-link");

  menuButton.addEventListener("click", () => {
    const isOpen = navbar.classList.toggle("nav-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.textContent = isOpen ? "Close" : "Menu";
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      navbar.classList.remove("nav-open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.textContent = "Menu";

      navLinks.forEach((navLink) => {
        const isCurrent = navLink === link;
        navLink.classList.toggle("active", isCurrent);
        if (isCurrent) {
          navLink.setAttribute("aria-current", "location");
        } else {
          navLink.removeAttribute("aria-current");
        }
      });
    });
  });
}

/* ========== ACTIVE NAV ON SCROLL ========== */

function initActiveNavOnScroll() {
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            const isCurrent = link.getAttribute("href") === `#${id}`;
            link.classList.toggle("active", isCurrent);
            if (isCurrent) {
              link.setAttribute("aria-current", "location");
            } else {
              link.removeAttribute("aria-current");
            }
          });
        }
      });
    },
    {
      rootMargin: `-${var(--header-height, 72px)} 0px -66% 0px`,
      threshold: 0.1,
    }
  );

  sections.forEach((section) => observer.observe(section));
}

/* ========== THEME TOGGLE ========== */

function initThemeToggle() {
  const toggle = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

  if (savedTheme) {
    document.documentElement.setAttribute("data-theme", savedTheme);
  } else if (prefersDark) {
    document.documentElement.setAttribute("data-theme", "dark");
  }

  updateToggleIcon();

  toggle.addEventListener("click", () => {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    const newTheme = currentTheme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
    updateToggleIcon();
  });

  toggle.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggle.click();
    }
  });

  function updateToggleIcon() {
    const theme = document.documentElement.getAttribute("data-theme");
    toggle.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
  }
}

/* ========== BACK TO TOP ========== */

function initBackToTop() {
  const btn = document.getElementById("back-to-top");
  const threshold = 300;

  window.addEventListener("scroll", () => {
    if (window.scrollY > threshold) {
      btn.classList.add("visible");
    } else {
      btn.classList.remove("visible");
    }
  }, { passive: true });

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ========== PROJECT MODAL ========== */

function initProjectModal() {
  const modal = document.getElementById("project-modal");
  const closeBtn = document.getElementById("modal-close");

  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });
}

function openModal(project) {
  const modal = document.getElementById("project-modal");
  const modalImage = document.getElementById("modal-image");
  const modalTitle = document.getElementById("modal-title");
  const modalDescription = document.getElementById("modal-description");
  const modalTech = document.getElementById("modal-technologies");
  const modalLink = document.getElementById("modal-link");

  modalImage.src = project.image;
  modalImage.alt = `${project.title} project screenshot`;
  modalTitle.textContent = project.title;
  modalDescription.textContent = project.description;
  modalTech.textContent = `Technologies: ${(project.technologies || []).join(", ")}`;
  modalLink.href = project.link;

  modal.hidden = false;
  requestAnimationFrame(() => modal.classList.add("visible"));
  document.body.style.overflow = "hidden";
  document.getElementById("modal-close").focus();
}

function closeModal() {
  const modal = document.getElementById("project-modal");
  modal.classList.remove("visible");
  document.body.style.overflow = "";
  setTimeout(() => {
    modal.hidden = true;
  }, 200);
}

/* ========== PROJECT FILTERS ========== */

function populateFilters() {
  const filterContainer = document.getElementById("project-filters");
  if (!filterContainer || allTechnologies.length === 0) return;

  allTechnologies.forEach((tech) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "filter-btn";
    btn.dataset.filter = tech;
    btn.textContent = tech;
    btn.addEventListener("click", () => filterProjects(tech, btn));
    filterContainer.appendChild(btn);
  });
}

function filterProjects(tech, clickedBtn) {
  const cards = document.querySelectorAll(".project-card");
  const buttons = document.querySelectorAll(".filter-btn");

  buttons.forEach((btn) => btn.classList.toggle("active", btn === clickedBtn));

  cards.forEach((card) => {
    const cardTechs = card.dataset.technologies.split(",");
    const shouldShow = tech === "all" || cardTechs.includes(tech);
    card.classList.toggle("hidden", !shouldShow);
  });
}

/* ========== UTILITY ========== */

// Make filterProjects globally accessible for filter buttons
window.filterProjects = filterProjects;