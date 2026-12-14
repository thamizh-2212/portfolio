/**
 * Edit `portfolioData` below to customize your portfolio content.
 * To use a real photo, set `photoUrl` to an image path (e.g. "./me.jpg").
 */
const portfolioData = {
  name: "THAMIZH",
  role: "Software Developer",
  availability: "Available for opportunities",
  location: "Remote / Open to relocate",
  email: "thamizht017@gmail.com",
  photoUrl: "./profile-photo.jpg",
  headline: "Building fast, thoughtful web experiences.",
  bio: "I design and engineer clean, accessible web applications with a focus on performance, maintainability, and intuitive user interfaces.",
  highlights: [
    "3+ years building responsive frontend and full-stack apps",
    "Strong focus on clean architecture, accessibility, and UX",
    "Experienced with modern JavaScript, APIs, and design systems",
  ],
  socials: [
    { label: "GitHub", url: "https://github.com/" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/thamizh-d-255692429/" },
  ],
  skills: [
    {
      category: "Technical Skills",
      items: [
        { name: "HTML", level: 95 },
        { name: "CSS", level: 92 },
        { name: "Java", level: 75 },
      ],
    },
    {
      category: "Soft Skills",
      items: [
        { name: "Problem Solving", level: 90 },
        { name: "Time Management", level: 88 },
      ],
    },
  ],
  projects: [
    {
      title: "AI Career Roadmap Maker",
      year: "2026",
      description:
        "An AI-based web application that helps students choose the right career path. Students enter their education, skills, interests, and career goals, and AI analyzes their details to generate a personalized career roadmap with required skills, learning resources, and progress tracking.",
      tags: ["AI", "Web App", "Career Guidance", "Progress Tracking"],
      liveUrl: "#",
      repoUrl: "#",
    },
  ],
  education: [
    {
      degree: "BCA (Bachelor of Computer Applications)",
      institution: "University madras / College Prince shri venkateshwara arts and science",
      period: "2024 – 2027",
      details:
        "Relevant coursework: Data Structures, Web Technologies, Database Management Systems, Operating Systems, and Software Engineering.",
    },
    {
      degree: "Higher Secondary (Computer Science)",
      institution: "Government Higher Secondary School",
      period: "",
      details: "",
    },
  ],
};

const VALID_TABS = ["skills", "project", "education"];
let toastTimer = null;

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 2400);
}

function renderProfile() {
  document.title = `${portfolioData.name} — Portfolio`;
  document.getElementById("profile-name").textContent = portfolioData.name;
  document.getElementById("profile-role").textContent = portfolioData.role;
  document.getElementById("availability-badge").textContent = portfolioData.availability;
  document.getElementById("profile-headline").textContent = portfolioData.headline;
  document.getElementById("profile-bio").textContent = portfolioData.bio;
  document.getElementById("profile-location").textContent = portfolioData.location;

  const contactCta = document.getElementById("contact-cta");
  contactCta.href = `mailto:${portfolioData.email}`;

  const highlightsEl = document.getElementById("profile-highlights");
  highlightsEl.innerHTML = portfolioData.highlights
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join("");

  const socialsEl = document.getElementById("social-links");
  socialsEl.innerHTML = portfolioData.socials
    .map(
      (link) =>
        `<a class="social-link" href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(link.label)}</a>`
    )
    .join("");

  const photoImg = document.getElementById("profile-photo");
  const placeholder = document.getElementById("photo-placeholder");
  if (portfolioData.photoUrl) {
    photoImg.src = portfolioData.photoUrl;
    photoImg.alt = `${portfolioData.name} portrait`;
    photoImg.hidden = false;
    placeholder.hidden = true;
  } else {
    photoImg.hidden = true;
    placeholder.hidden = false;
  }
}

function renderSkillsMarkup() {
  const totalSkills = portfolioData.skills.reduce(
    (sum, group) => sum + group.items.length,
    0
  );

  const groupsHtml = portfolioData.skills
    .map((group) => {
      const itemsHtml = group.items
        .map((skill) => {
          const level = Math.max(0, Math.min(100, Number(skill.level) || 0));
          return `
            <div class="skill-item">
              <div class="skill-item__row">
                <span>${escapeHtml(skill.name)}</span>
                <span class="skill-item__level">${level}%</span>
              </div>
              <div class="skill-bar" role="progressbar" aria-valuenow="${level}" aria-valuemin="0" aria-valuemax="100" aria-label="${escapeHtml(skill.name)} proficiency">
                <div class="skill-bar__fill" style="width: ${level}%"></div>
              </div>
            </div>
          `;
        })
        .join("");

      return `
        <article class="skill-group">
          <h3 class="skill-group__title">${escapeHtml(group.category)}</h3>
          <div class="skill-list">${itemsHtml}</div>
        </article>
      `;
    })
    .join("");

  return `
    <div class="content-panel-inner">
      <div class="section-header">
        <h2 class="section-header__title">Skills</h2>
        <span class="section-header__count">${totalSkills} skills</span>
      </div>
      <div class="skills-grid">${groupsHtml}</div>
    </div>
  `;
}

function renderProjectsMarkup() {
  const projectCount = portfolioData.projects.length;
  const cardsHtml = portfolioData.projects
    .map((project) => {
      const tagsHtml = project.tags
        .map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`)
        .join("");

      return `
        <article class="project-card">
          <div class="project-card__top">
            <h3 class="project-card__title">${escapeHtml(project.title)}</h3>
            <span class="project-card__year">${escapeHtml(project.year)}</span>
          </div>
          <p class="project-card__desc">${escapeHtml(project.description)}</p>
          <div class="tag-list">${tagsHtml}</div>
          <div class="project-card__links">
            <a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer">Live Demo</a>
            <a href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noopener noreferrer">Source Code</a>
          </div>
        </article>
      `;
    })
    .join("");

  return `
    <div class="content-panel-inner">
      <div class="section-header">
        <h2 class="section-header__title">Featured Projects</h2>
        <span class="section-header__count">${projectCount} ${projectCount === 1 ? "project" : "projects"}</span>
      </div>
      <div class="projects-grid">${cardsHtml}</div>
    </div>
  `;
}

function renderEducationMarkup() {
  const itemsHtml = portfolioData.education
    .map(
      (edu) => `
        <article class="edu-card">
          <div class="edu-card__header">
            <h3 class="edu-card__degree">${escapeHtml(edu.degree)}</h3>
            ${edu.period ? `<span class="edu-card__period">${escapeHtml(edu.period)}</span>` : ""}
          </div>
          <p class="edu-card__school">${escapeHtml(edu.institution)}</p>
          ${edu.details ? `<p class="edu-card__details">${escapeHtml(edu.details)}</p>` : ""}
        </article>
      `
    )
    .join("");

  return `
    <div class="content-panel-inner">
      <div class="section-header">
        <h2 class="section-header__title">Education &amp; Credentials</h2>
        <span class="section-header__count">${portfolioData.education.length} entries</span>
      </div>
      <div class="education-timeline">${itemsHtml}</div>
    </div>
  `;
}

const TAB_RENDERERS = {
  skills: renderSkillsMarkup,
  project: renderProjectsMarkup,
  education: renderEducationMarkup,
};

function activateTab(tabKey, updateHash = true) {
  const normalized = tabKey === "projects" ? "project" : tabKey;
  const activeKey = VALID_TABS.includes(normalized) ? normalized : "skills";
  const tabs = document.querySelectorAll(".tab-btn");
  const panel = document.getElementById("content-panel");

  tabs.forEach((btn) => {
    const isSelected = btn.dataset.tab === activeKey;
    btn.classList.toggle("is-active", isSelected);
    btn.setAttribute("aria-selected", String(isSelected));
    btn.tabIndex = isSelected ? 0 : -1;
  });

  panel.setAttribute("aria-labelledby", `tab-${activeKey}`);
  panel.innerHTML = TAB_RENDERERS[activeKey]();

  if (updateHash && window.location.hash !== `#${activeKey}`) {
    history.replaceState(null, "", `#${activeKey}`);
  }
}

function setupTabs() {
  const tabButtons = Array.from(document.querySelectorAll(".tab-btn"));

  tabButtons.forEach((btn, index) => {
    btn.addEventListener("click", () => activateTab(btn.dataset.tab));

    btn.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      const delta = event.key === "ArrowRight" ? 1 : -1;
      const nextIndex = (index + delta + tabButtons.length) % tabButtons.length;
      const nextTab = tabButtons[nextIndex];
      nextTab.focus();
      activateTab(nextTab.dataset.tab);
    });
  });

  window.addEventListener("hashchange", () => {
    const hashTab = window.location.hash.replace("#", "").toLowerCase();
    activateTab(hashTab, false);
  });

  const initialTab = window.location.hash.replace("#", "").toLowerCase() || "skills";
  activateTab(initialTab, false);
}

function setupTheme() {
  const toggleBtn = document.getElementById("theme-toggle");
  const storageKey = "portfolio-theme";

  const applyTheme = (theme) => {
    document.documentElement.setAttribute("data-theme", theme);
    const label = toggleBtn.querySelector(".theme-toggle__label");
    if (label) {
      label.textContent = theme === "dark" ? "Light" : "Dark";
    }
  };

  let savedTheme = null;
  try {
    savedTheme = localStorage.getItem(storageKey);
  } catch {
    savedTheme = null;
  }

  const prefersDark =
    window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(savedTheme || (prefersDark ? "dark" : "light"));

  toggleBtn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    try {
      localStorage.setItem(storageKey, next);
    } catch {
      // Ignore storage restrictions in private contexts
    }
  });
}

function setupCopyEmail() {
  const copyBtn = document.getElementById("copy-email-btn");
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.email);
      showToast(`Copied ${portfolioData.email}`);
    } catch {
      showToast(`Email: ${portfolioData.email}`);
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderProfile();
  setupTheme();
  setupTabs();
  setupCopyEmail();
});
