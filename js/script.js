/* JSON-driven portfolio using vanilla JavaScript */

const DATA_URL = "data/portfolio.json";
let activeFilter = "All";

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  document.getElementById("retry-btn").addEventListener("click", loadPortfolio);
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
      throw new Error(`HTTP ${response.status}: Could not load ${DATA_URL}`);
    }

    const data = await response.json();
    renderAll(data);
    loadingEl.hidden = true;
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
  renderProjects(projects, activeFilter);
  renderEducation(education);
  renderContact(personalInfo, socialLinks);
  renderFooter(footer, personalInfo);

  const visibleIds = ["hero", "about", "skills", "projects", "education", "contact", "site-footer"];
  visibleIds.forEach((id) => {
    document.getElementById(id).hidden = false;
  });
}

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
    const article = document.createElement("article");
    article.className = "about-item";

    const heading = document.createElement("h3");
    heading.textContent = entry.title;

    const body = document.createElement("p");
    body.textContent = entry.text;

    article.append(heading, body);
    container.appendChild(article);
  });
}

function renderSkills(skills) {
  const container = document.getElementById("skills-container");
  container.replaceChildren();

  skills.forEach((group) => {
    const article = document.createElement("article");
    article.className = "skill-group";

    const heading = document.createElement("h3");
    heading.textContent = group.category;

    const list = document.createElement("ul");
    list.className = "skill-list";

    group.items.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      list.appendChild(li);
    });

    article.append(heading, list);
    container.appendChild(article);
  });
}

function renderProjectFilters(projects) {
  const select = document.getElementById("project-filter");
  select.replaceChildren();

  const techSet = new Set(["All"]);
  projects.forEach((project) => {
    (project.technologies || []).forEach((tech) => techSet.add(tech));
  });

  if (!techSet.has(activeFilter)) {
    activeFilter = "All";
  }

  techSet.forEach((tech) => {
    const option = document.createElement("option");
    option.value = tech;
    option.textContent = tech;
    option.selected = tech === activeFilter;
    select.appendChild(option);
  });

  select.onchange = () => {
    activeFilter = select.value;
    renderProjects(projects, activeFilter);
  };
}

function renderProjects(projects, activeTech) {
  const container = document.getElementById("projects-container");
  container.replaceChildren();

  const filteredProjects = activeTech === "All"
    ? projects
    : projects.filter((project) => (project.technologies || []).includes(activeTech));

  filteredProjects.forEach((project) => {
    const article = document.createElement("article");
    article.className = "project-card";

    const img = document.createElement("img");
    img.src = project.image;
    img.alt = `${project.title} project screenshot`;
    img.className = "project-image";
    img.loading = "lazy";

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
    repoLink.className = "project-link";
    repoLink.textContent = "View on GitHub";

    info.append(title, description, technologies, repoLink);
    article.append(img, info);
    container.appendChild(article);
  });
}

function renderEducation(educationList) {
  const container = document.getElementById("education-container");
  container.replaceChildren();

  educationList.forEach((education) => {
    const article = document.createElement("article");
    article.className = "education-item";

    const dates = document.createElement("p");
    dates.className = "edu-date";
    dates.textContent = education.dates;

    const program = document.createElement("h3");
    program.textContent = education.program;

    const institution = document.createElement("p");
    institution.className = "edu-institution";
    institution.textContent = education.institution;

    const location = document.createElement("p");
    location.className = "edu-location";
    location.textContent = education.location || "";

    const description = document.createElement("p");
    description.textContent = education.description;

    article.append(dates, program, institution, location, description);
    container.appendChild(article);
  });
}

function renderContact(info, socialLinks) {
  const container = document.getElementById("contact-container");
  container.replaceChildren();

  const lead = document.createElement("p");
  lead.className = "contact-lead";
  lead.textContent = `You can contact me for academic work, internships, or software development opportunities. I am based in ${info.location}.`;

  const list = document.createElement("ul");
  list.className = "contact-list";
  list.appendChild(createContactItem("Email", info.email, `mailto:${info.email}`, false));

  socialLinks.forEach((social) => {
    list.appendChild(createContactItem(social.platform, social.label, social.url, true));
  });

  container.append(lead, list);
}

function createContactItem(platform, label, href, external) {
  const item = document.createElement("li");
  const link = document.createElement("a");
  link.href = href;
  link.textContent = `${platform}: ${label}`;

  if (external) {
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }

  item.appendChild(link);
  return item;
}

function renderFooter(footer, info) {
  document.getElementById("footer-brand").textContent =
    (footer && footer.brand) || info.shortName || info.fullName;
  document.getElementById("footer-copyright").textContent =
    (footer && footer.copyright) || `© ${new Date().getFullYear()} ${info.fullName}`;
}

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
    link.addEventListener("click", () => {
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
