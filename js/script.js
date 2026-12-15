/* JSON-driven portfolio using vanilla JavaScript */

const DATA_URL = "data/portfolio.json";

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
  renderProjects(projects);
  renderEducation(education);
  renderContact(personalInfo, socialLinks);
  renderFooter(footer, personalInfo, socialLinks);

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
    const col = document.createElement("div");
    col.className = "col-md-6 col-lg-3";

    const card = document.createElement("div");
    card.className = "about-card";

    const heading = document.createElement("h3");
    heading.textContent = entry.title;

    const body = document.createElement("p");
    body.textContent = entry.text;

    card.append(heading, body);
    col.appendChild(card);
    container.appendChild(col);
  });
}

function renderSkills(skills) {
  const container = document.getElementById("skills-container");
  container.replaceChildren();

  skills.forEach((group) => {
    const col = document.createElement("div");
    col.className = "col-md-6 col-lg-4";

    const card = document.createElement("div");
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
    col.appendChild(card);
    container.appendChild(col);
  });
}

function renderProjects(projects) {
  const container = document.getElementById("projects-container");
  container.replaceChildren();

  projects.forEach((project) => {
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
    repoLink.className = "btn primary-btn";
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
    const col = document.createElement("div");
    col.className = "col-md-6 col-lg-4";

    const card = document.createElement("div");
    card.className = "card h-100 shadow-sm border-0";

    const cardBody = document.createElement("div");
    cardBody.className = "card-body d-flex flex-column";

    const dates = document.createElement("span");
    dates.className = "badge bg-dark mb-2";
    dates.textContent = education.dates;

    const program = document.createElement("h4");
    program.className = "card-title";
    program.textContent = education.program;

    const institution = document.createElement("h5");
    institution.className = "card-text text-muted fw-bold";
    institution.textContent = education.institution;

    const location = document.createElement("p");
    location.className = "card-text text-muted small";
    location.innerHTML = `<i class="bi bi-geo-alt"></i> ${education.location || ""}`;

    const description = document.createElement("p");
    description.className = "card-text flex-grow-1";
    description.textContent = education.description;

    cardBody.append(dates, program, institution, location, description);
    card.appendChild(cardBody);
    col.appendChild(card);
    container.appendChild(col);
  });
}

function renderContact(info, socialLinks) {
  const container = document.getElementById("contact-container");
  container.replaceChildren();

  const col = document.createElement("div");
  col.className = "col-12";

  const card = document.createElement("div");
  card.className = "card shadow-sm border-0";

  const cardBody = document.createElement("div");
  cardBody.className = "card-body";

  const lead = document.createElement("p");
  lead.className = "lead text-muted";
  lead.textContent = `Open to academic collaborations, internships, and software development opportunities.`;

  const location = document.createElement("p");
  location.className = "text-muted";
  location.innerHTML = `<i class="bi bi-geo-alt"></i> Based in ${info.location}.`;

  const emailBtn = document.createElement("a");
  emailBtn.href = `mailto:${info.email}`;
  emailBtn.className = "btn primary-btn";
  emailBtn.textContent = `Email Me`;

  cardBody.append(lead, location, emailBtn);
  card.appendChild(cardBody);
  col.appendChild(card);
  container.appendChild(col);
}

function renderFooter(footer, info, socialLinks) {
  document.getElementById("footer-brand").textContent =
    (footer && footer.brand) || info.shortName || info.fullName;
  document.getElementById("footer-copyright").textContent =
    (footer && footer.copyright) || `© ${new Date().getFullYear()} ${info.fullName}`;

  // Add social links to footer (inside footer-left, next to brand)
  const footerLeft = document.querySelector(".footer-left");
  if (footerLeft && socialLinks && socialLinks.length > 0) {
    const socialDiv = document.createElement("div");
    socialDiv.className = "footer-social d-flex gap-3";

    socialLinks.forEach((social) => {
      const link = document.createElement("a");
      link.href = social.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.className = "text-muted text-decoration-none d-flex align-items-center gap-1";
      link.style.fontSize = "0.875rem";
      if (social.platform === "GitHub") {
        link.innerHTML = `<i class="bi bi-github"></i> ${social.label}`;
      } else if (social.platform === "Facebook") {
        link.innerHTML = `<i class="bi bi-facebook"></i> ${social.label}`;
      } else {
        link.textContent = `${social.platform}: ${social.label}`;
      }
      socialDiv.appendChild(link);
    });

    footerLeft.appendChild(socialDiv);
  }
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
