/* ==========================================================================
   JSON-Driven Portfolio Application (Vanilla ES6+)
   ========================================================================== */

const DATA_URL = "data/portfolio.json";
const ROMAN_NUMERALS = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

const state = {
  portfolio: null,
  activeFilter: "All",
  lastFocusedEl: null,
};

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initNavigation();
  initModal();
  initBackToTop();

  const retryBtn = document.getElementById("retry-btn");
  if (retryBtn) {
    retryBtn.addEventListener("click", loadPortfolio);
  }

  loadPortfolio();
});

async function loadPortfolio() {
  const loadingEl = document.getElementById("loading-state");
  const errorEl = document.getElementById("error-state");
  const errorMsgEl = document.getElementById("error-message");

  loadingEl.hidden = false;
  errorEl.hidden = true;

  try {
    const response = await fetch(DATA_URL);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status} — Could not load ${DATA_URL}`);
    }

    const data = await response.json();
    state.portfolio = data;

    renderAll(data);
    loadingEl.hidden = true;
    revealSections();
    initScrollSpy();
  } catch (error) {
    console.error("Portfolio load failed:", error);
    loadingEl.hidden = true;
    errorMsgEl.textContent = `Failed to load portfolio data (${error.message}).`;
    errorEl.hidden = false;
  }
}

function renderAll(data) {
  const { personalInfo, socialLinks, skills, projects, education, footer } = data;

  document.title = `${personalInfo.fullName} | Portfolio`;
  document.getElementById("nav-brand").textContent = personalInfo.shortName || personalInfo.fullName;

  renderHero(personalInfo);
  renderAbout(personalInfo.about);
  renderSkills(skills);
  renderProjectFilters(projects);
  renderProjects(projects, state.activeFilter);
  renderEducation(education);
  renderContact(personalInfo, socialLinks);
  renderFooter(footer, personalInfo);

  const visibleIds = ["hero", "about", "skills", "projects", "education", "contact", "site-footer"];
  visibleIds.forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.hidden = false;
  });
}

function renderHero(info) {
  document.getElementById("hero-role").textContent = `— ${info.role}`;
  document.getElementById("hero-name").textContent = info.fullName;
  document.getElementById("hero-tagline").textContent = info.tagline;

  const img = document.getElementById("hero-image");
  img.src = info.profileImage;
  img.alt = info.profileAlt || `${info.fullName} profile photo`;

  const avatarBtn = document.getElementById("hero-avatar-btn");
  if (avatarBtn) {
    avatarBtn.onclick = () =>
      openModal({
        title: info.fullName,
        description: `${info.role} — ${info.location}`,
        image: info.profileImage,
        technologies: [],
        link: "",
      });
  }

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
    { index: "01", title: "Introduction", text: about.intro },
    { index: "02", title: "Background", text: about.background },
    { index: "03", title: "Interests", text: about.interests },
    { index: "04", title: "Goals", text: about.goals },
  ];

  entries.forEach((entry) => {
    const card = document.createElement("article");
    card.className = "glass-card reveal";

    const idx = document.createElement("span");
    idx.className = "card-index";
    idx.textContent = entry.index;

    const heading = document.createElement("h3");
    heading.textContent = entry.title;

    const body = document.createElement("p");
    body.textContent = entry.text;

    card.append(idx, heading, body);
    container.appendChild(card);
  });
}

function renderSkills(skills) {
  const container = document.getElementById("skills-container");
  container.replaceChildren();

  skills.forEach((group, idx) => {
    const card = document.createElement("article");
    card.className = "glass-card skill-card reveal";

    const indexEl = document.createElement("span");
    indexEl.className = "card-index";
    indexEl.textContent = String(idx + 1).padStart(2, "0");

    const heading = document.createElement("h3");
    heading.textContent = group.category;

    const list = document.createElement("ul");
    list.className = "skill-pill-list";

    group.items.forEach((item) => {
      const li = document.createElement("li");
      li.className = "skill-pill";
      li.textContent = item;
      list.appendChild(li);
    });

    card.append(indexEl, heading, list);
    container.appendChild(card);
  });
}

function renderProjectFilters(projects) {
  const filterBar = document.getElementById("project-filters");
  filterBar.replaceChildren();

  const techSet = new Set(["All"]);
  projects.forEach((proj) => {
    (proj.technologies || []).forEach((tech) => techSet.add(tech));
  });

  Array.from(techSet).forEach((tech) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `filter-btn${state.activeFilter === tech ? " active" : ""}`;
    btn.textContent = tech;
    btn.addEventListener("click", () => {
      state.activeFilter = tech;
      renderProjectFilters(projects);
      renderProjects(projects, tech);
    });
    filterBar.appendChild(btn);
  });
}

function renderProjects(projects, activeTech) {
  const container = document.getElementById("projects-container");
  container.replaceChildren();

  const filtered =
    activeTech === "All"
      ? projects
      : projects.filter((p) => (p.technologies || []).includes(activeTech));

  filtered.forEach((project, idx) => {
    const card = document.createElement("article");
    card.className = "project-card";

    const thumbBtn = document.createElement("button");
    thumbBtn.type = "button";
    thumbBtn.className = "project-thumb-btn";
    thumbBtn.setAttribute("aria-label", `Preview ${project.title}`);
    thumbBtn.addEventListener("click", () => openModal(project));

    const img = document.createElement("img");
    img.src = project.image;
    img.alt = `${project.title} project preview`;
    img.className = "project-thumb";
    img.loading = "lazy";

    const hint = document.createElement("span");
    hint.className = "project-thumb-hint";
    hint.textContent = "Preview";

    thumbBtn.append(img, hint);

    const info = document.createElement("div");
    info.className = "project-info";

    const top = document.createElement("div");
    top.className = "project-top";

    const roman = document.createElement("span");
    roman.className = "project-roman";
    roman.textContent = ROMAN_NUMERALS[idx] || String(idx + 1);

    const title = document.createElement("h3");
    title.textContent = project.title;

    top.append(roman, title);

    const desc = document.createElement("p");
    desc.textContent = project.description;

    const techList = document.createElement("div");
    techList.className = "tech-list";
    (project.technologies || []).forEach((tech) => {
      const badge = document.createElement("span");
      badge.className = "tech-badge";
      badge.textContent = tech;
      techList.appendChild(badge);
    });

    const actions = document.createElement("div");
    actions.className = "project-actions";

    const previewBtn = document.createElement("button");
    previewBtn.type = "button";
    previewBtn.className = "project-link";
    previewBtn.textContent = "Quick Preview";
    previewBtn.addEventListener("click", () => openModal(project));

    const repoLink = document.createElement("a");
    repoLink.href = project.link;
    repoLink.target = "_blank";
    repoLink.rel = "noopener noreferrer";
    repoLink.className = "project-link";
    repoLink.textContent = "Repository ↗";

    actions.append(previewBtn, repoLink);
    info.append(top, desc, techList, actions);
    card.append(thumbBtn, info);
    container.appendChild(card);
  });
}

function renderEducation(educationList) {
  const container = document.getElementById("education-container");
  container.replaceChildren();

  educationList.forEach((edu) => {
    const card = document.createElement("article");
    card.className = "glass-card education-card reveal";

    const meta = document.createElement("div");
    const dateBadge = document.createElement("span");
    dateBadge.className = "edu-date";
    dateBadge.textContent = edu.dates;

    const loc = document.createElement("p");
    loc.className = "edu-location";
    loc.textContent = edu.location || "";

    meta.append(dateBadge, loc);

    const details = document.createElement("div");
    const program = document.createElement("h3");
    program.textContent = edu.program;

    const institution = document.createElement("p");
    institution.style.fontWeight = "500";
    institution.style.marginBottom = "0.5rem";
    institution.textContent = edu.institution;

    const desc = document.createElement("p");
    desc.textContent = edu.description;

    details.append(program, institution, desc);
    card.append(meta, details);
    container.appendChild(card);
  });
}

function renderContact(info, socialLinks) {
  const container = document.getElementById("contact-container");
  container.replaceChildren();

  const left = document.createElement("div");
  const lead = document.createElement("p");
  lead.className = "contact-lead";
  lead.textContent = `Open to academic collaborations, internships, and software development opportunities. Based in ${info.location}.`;

  const emailBtn = document.createElement("a");
  emailBtn.href = `mailto:${info.email}`;
  emailBtn.className = "btn primary-btn";
  emailBtn.textContent = `Email ${info.email}`;

  left.append(lead, emailBtn);

  const right = document.createElement("div");
  right.className = "contact-links";

  const emailItem = createContactRow("Email", info.email, `mailto:${info.email}`, false);
  right.appendChild(emailItem);

  socialLinks.forEach((social) => {
    right.appendChild(createContactRow(social.platform, social.label, social.url, true));
  });

  container.append(left, right);
}

function createContactRow(platform, label, href, external) {
  const link = document.createElement("a");
  link.href = href;
  link.className = "contact-item";
  if (external) {
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }

  const leftSpan = document.createElement("span");
  leftSpan.className = "contact-platform";
  leftSpan.textContent = platform;

  const rightSpan = document.createElement("span");
  rightSpan.textContent = `${label} ↗`;

  link.append(leftSpan, rightSpan);
  return link;
}

function renderFooter(footer, info) {
  document.getElementById("footer-brand").textContent =
    (footer && footer.brand) || info.shortName || info.fullName;
  document.getElementById("footer-copyright").textContent =
    (footer && footer.copyright) || `© ${new Date().getFullYear()} ${info.fullName}`;
}

/* Interactive Feature 1: Dark / Light Theme Toggle */
function initThemeToggle() {
  const toggleBtn = document.getElementById("theme-toggle");
  const labelEl = document.getElementById("theme-label");
  const saved = localStorage.getItem("portfolio-theme");

  if (saved === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
    labelEl.textContent = "Light";
  }

  toggleBtn.addEventListener("click", () => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    if (isDark) {
      document.documentElement.removeAttribute("data-theme");
      localStorage.setItem("portfolio-theme", "light");
      labelEl.textContent = "Dark";
    } else {
      document.documentElement.setAttribute("data-theme", "dark");
      localStorage.setItem("portfolio-theme", "dark");
      labelEl.textContent = "Light";
    }
  });
}

/* Interactive Feature 2: Mobile Hamburger Menu */
function initNavigation() {
  const navbar = document.getElementById("navbar");
  const hamburger = document.getElementById("hamburger-btn");
  const mobileLinks = document.querySelectorAll("#mobile-menu .nav-link");

  hamburger.addEventListener("click", () => {
    const isOpen = navbar.classList.toggle("nav-open");
    hamburger.setAttribute("aria-expanded", String(isOpen));
  });

  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navbar.classList.remove("nav-open");
      hamburger.setAttribute("aria-expanded", "false");
    });
  });
}

/* Interactive Feature 4: Project Lightbox Modal */
function initModal() {
  const modal = document.getElementById("project-modal");
  const closeBtn = document.getElementById("modal-close");

  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });
}

function openModal(project) {
  state.lastFocusedEl = document.activeElement;
  const modal = document.getElementById("project-modal");
  document.getElementById("modal-image").src = project.image;
  document.getElementById("modal-image").alt = `${project.title} preview`;
  document.getElementById("modal-title").textContent = project.title;
  document.getElementById("modal-description").textContent = project.description;
  const modalLink = document.getElementById("modal-link");
  if (project.link) {
    modalLink.href = project.link;
    modalLink.hidden = false;
  } else {
    modalLink.hidden = true;
  }

  const techEl = document.getElementById("modal-tech");
  techEl.replaceChildren();
  (project.technologies || []).forEach((tech) => {
    const badge = document.createElement("span");
    badge.className = "tech-badge";
    badge.textContent = tech;
    techEl.appendChild(badge);
  });
  techEl.hidden = !(project.technologies && project.technologies.length);

  modal.hidden = false;
  document.getElementById("modal-close").focus();
}

function closeModal() {
  document.getElementById("project-modal").hidden = true;
  if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === "function") {
    state.lastFocusedEl.focus();
  }
}

/* Interactive Feature 5: Back-to-Top, Scroll Reveal & Active Nav */
function initBackToTop() {
  const btn = document.getElementById("back-to-top");

  window.addEventListener("scroll", () => {
    btn.hidden = window.scrollY < 320;
  });

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function revealSections() {
  const items = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  items.forEach((el) => observer.observe(el));
}

function initScrollSpy() {
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("data-section") === id);
          });
        }
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );

  sections.forEach((section) => observer.observe(section));
}
