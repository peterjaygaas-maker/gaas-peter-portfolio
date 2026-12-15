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
    const col = document.createElement("div");
    col.className = "col-md-6 col-lg-3";

    const card = document.createElement("div");
    card.className = "card h-100 border-0 shadow-sm";

    const cardBody = document.createElement("div");
    cardBody.className = "card-body";

    const heading = document.createElement("h3");
    heading.className = "card-title h5 text-primary";
    heading.textContent = entry.title;

    const body = document.createElement("p");
    body.className = "card-text text-muted small";
    body.textContent = entry.text;

    cardBody.append(heading, body);
    card.appendChild(cardBody);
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
    card.className = "card h-100 border-0 shadow-sm";

    const cardBody = document.createElement("div");
    cardBody.className = "card-body";

    const heading = document.createElement("h3");
    heading.className = "card-title h5 text-primary mb-3";
    heading.textContent = group.category;

    const badgeWrap = document.createElement("div");
    badgeWrap.className = "d-flex flex-wrap gap-2";

    group.items.forEach((item) => {
      const badge = document.createElement("span");
      badge.className = "badge bg-light text-dark border px-3 py-2 fs-6";
      badge.textContent = item;
      badgeWrap.appendChild(badge);
    });

    cardBody.append(heading, badgeWrap);
    card.appendChild(cardBody);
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
    dates.className = "badge bg-primary mb-2";
    dates.textContent = education.dates;

    const program = document.createElement("h4");
    program.className = "card-title";
    program.textContent = education.program;

    const institution = document.createElement("h5");
    institution.className = "card-text text-muted fw-bold";
    institution.textContent = education.institution;

    const location = document.createElement("p");
    location.className = "card-text text-secondary small";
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

  // Left column - Contact info and message
  const leftCol = document.createElement("div");
  leftCol.className = "col-md-6";

  const infoCard = document.createElement("div");
  infoCard.className = "card h-100 shadow-sm border-0";

  const infoCardBody = document.createElement("div");
  infoCardBody.className = "card-body";

  const lead = document.createElement("p");
  lead.className = "lead text-muted";
  lead.textContent = `Open to academic collaborations, internships, and software development opportunities.`;

  const location = document.createElement("p");
  location.className = "text-secondary";
  location.innerHTML = `<i class="bi bi-geo-alt"></i> Based in ${info.location}.`;

  const emailBtn = document.createElement("a");
  emailBtn.href = `mailto:${info.email}`;
  emailBtn.className = "btn primary-btn mb-3";
  emailBtn.textContent = `Email Me`;

  infoCardBody.append(lead, location, emailBtn);
  infoCard.appendChild(infoCardBody);
  leftCol.appendChild(infoCard);

  // Social links card
  const socialCard = document.createElement("div");
  socialCard.className = "card mt-3 shadow-sm border-0";

  const socialCardBody = document.createElement("div");
  socialCardBody.className = "card-body";

  const socialTitle = document.createElement("h5");
  socialTitle.className = "card-title mb-3";
  socialTitle.textContent = "Connect with me";

  const socialList = document.createElement("ul");
  socialList.className = "list-unstyled";

  socialLinks.forEach((social) => {
    const li = document.createElement("li");
    li.className = "mb-2";

    const link = document.createElement("a");
    link.href = social.url;
    link.className = "text-decoration-none d-flex align-items-center gap-2";
    if (social.platform === "GitHub") {
      link.innerHTML = `<i class="bi bi-github text-dark fs-5"></i> ${social.label}`;
    } else if (social.platform === "Facebook") {
      link.innerHTML = `<i class="bi bi-facebook text-primary fs-5"></i> ${social.label}`;
    } else {
      link.textContent = `${social.platform}: ${social.label}`;
    }
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    li.appendChild(link);
    socialList.appendChild(li);
  });

  socialCardBody.append(socialTitle, socialList);
  socialCard.appendChild(socialCardBody);
  leftCol.appendChild(socialCard);

  // Right column - Simple contact form
  const rightCol = document.createElement("div");
  rightCol.className = "col-md-6";

  const formCard = document.createElement("div");
  formCard.className = "card h-100 shadow-sm border-0";

  const formCardBody = document.createElement("div");
  formCardBody.className = "card-body";

  const formTitle = document.createElement("h5");
  formTitle.className = "card-title mb-3";
  formTitle.textContent = "Send a Message";

  const form = document.createElement("form");
  form.className = "needs-validation";
  form.noValidate = true;

  const nameGroup = document.createElement("div");
  nameGroup.className = "mb-3";
  nameGroup.innerHTML = `
    <label for="contact-name" class="form-label">Name</label>
    <input type="text" class="form-control" id="contact-name" required>
    <div class="invalid-feedback">Please enter your name</div>
  `;

  const emailGroup = document.createElement("div");
  emailGroup.className = "mb-3";
  emailGroup.innerHTML = `
    <label for="contact-email" class="form-label">Email</label>
    <input type="email" class="form-control" id="contact-email" required>
    <div class="invalid-feedback">Please enter a valid email</div>
  `;

  const subjectGroup = document.createElement("div");
  subjectGroup.className = "mb-3";
  subjectGroup.innerHTML = `
    <label for="contact-subject" class="form-label">Subject</label>
    <input type="text" class="form-control" id="contact-subject" required>
    <div class="invalid-feedback">Please enter a subject</div>
  `;

  const messageGroup = document.createElement("div");
  messageGroup.className = "mb-3";
  messageGroup.innerHTML = `
    <label for="contact-message" class="form-label">Message</label>
    <textarea class="form-control" id="contact-message" rows="4" required></textarea>
    <div class="invalid-feedback">Please enter a message</div>
  `;

  const submitBtn = document.createElement("button");
  submitBtn.type = "submit";
  submitBtn.className = "btn primary-btn w-100";
  submitBtn.textContent = "Send Message";

  form.append(nameGroup, emailGroup, subjectGroup, messageGroup, submitBtn);
  formCardBody.append(formTitle, form);
  formCard.appendChild(formCardBody);
  rightCol.appendChild(formCard);

  container.append(leftCol, rightCol);

  // Add form validation
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (form.checkValidity()) {
      alert("Thanks for your message! I'll get back to you soon.");
      form.reset();
      form.classList.remove("was-validated");
    } else {
      form.classList.add("was-validated");
    }
  });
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
