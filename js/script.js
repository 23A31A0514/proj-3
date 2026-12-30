/* ==========================================================================
   KOPPULA LAKSHMI SOWJANYA — PORTFOLIO INTERACTIONS & RENDERING
   Vanilla JS only · Lightweight · Accessible · Zero fabricated data
   ========================================================================== */

(function () {
  "use strict";

  const RESUME_PATH = "assets/resume/KOPPULA_LAKSHMI_SOWJANYA_ATS_RESUME.pdf";
  const EMAIL_ADDRESS = "koppulalakshmisowjanya@gmail.com";

  const TYPING_ROLES = [
    "Aspiring Software Engineer",
    "Computer Science Undergraduate",
    "AI & ML Enthusiast",
    "Full Stack Developer",
    "Problem Solver"
  ];

  // Utility: Escape HTML to keep dynamic templates clean and safe
  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Toast helper
  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("portfolioToast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 3600);
  }

  // Check if a local file actually exists (handles file:// gracefully too)
  async function checkAssetExists(url) {
    if (!url || window.location.protocol === "file:") return false;
    try {
      const res = await fetch(url, { method: "HEAD" });
      return res.ok;
    } catch {
      return false;
    }
  }

  // ------------------------------------------------------------------
  // 1. LIGHT / DARK THEME TOGGLE
  // ------------------------------------------------------------------
  function initTheme() {
    const html = document.documentElement;
    const toggleBtn = document.getElementById("themeToggleBtn");
    const saved = localStorage.getItem("sowjanya-theme");
    const initial = saved === "dark" ? "dark" : "light";
    html.setAttribute("data-theme", initial);
    updateThemeIcon(initial);

    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        const current = html.getAttribute("data-theme") === "dark" ? "dark" : "light";
        const next = current === "dark" ? "light" : "dark";
        html.setAttribute("data-theme", next);
        localStorage.setItem("sowjanya-theme", next);
        updateThemeIcon(next);
      });
    }
  }

  function updateThemeIcon(theme) {
    const isDark = theme === "dark";
    const iconHtml = isDark
      ? '<i class="fa-solid fa-sun" aria-hidden="true"></i>'
      : '<i class="fa-solid fa-moon" aria-hidden="true"></i>';
    const label = isDark ? "Switch to light mode" : "Switch to dark mode";
    const title = isDark ? "Light mode" : "Dark mode";

    ["themeToggleBtn", "themeToggleBtnMobile"].forEach((id) => {
      const btn = document.getElementById(id);
      if (!btn) return;
      btn.innerHTML = iconHtml;
      btn.setAttribute("aria-label", label);
      btn.setAttribute("title", title);
    });
  }

  // ------------------------------------------------------------------
  // 2. TYPING EFFECT
  // ------------------------------------------------------------------
  function initTyping() {
    const el = document.getElementById("typedRole");
    if (!el) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      el.textContent = TYPING_ROLES[0];
      return;
    }

    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function tick() {
      const current = TYPING_ROLES[roleIndex];
      if (!deleting) {
        charIndex++;
        el.textContent = current.slice(0, charIndex);
        if (charIndex === current.length) {
          deleting = true;
          setTimeout(tick, 1850);
          return;
        }
        setTimeout(tick, 68);
      } else {
        charIndex--;
        el.textContent = current.slice(0, charIndex);
        if (charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % TYPING_ROLES.length;
          setTimeout(tick, 320);
          return;
        }
        setTimeout(tick, 38);
      }
    }
    tick();
  }

  // ------------------------------------------------------------------
  // 3. NAVBAR SCROLL, ACTIVE SECTION TRACKING, MOBILE MENU, BACK-TO-TOP
  // ------------------------------------------------------------------
  function initNavigation() {
    const nav = document.getElementById("mainNavbar");
    const progress = document.getElementById("scrollProgress");
    const backToTop = document.getElementById("backToTopBtn");
    const navLinks = Array.from(document.querySelectorAll(".portfolio-nav .nav-link[href^='#']"));
    const sections = navLinks
      .map((l) => document.querySelector(l.getAttribute("href")))
      .filter(Boolean);

    function onScroll() {
      const y = window.scrollY || document.documentElement.scrollTop;
      if (nav) nav.classList.toggle("scrolled", y > 24);
      if (backToTop) backToTop.classList.toggle("show", y > 420);

      if (progress) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0;
        progress.style.width = pct + "%";
      }

      // Active link highlighting
      let activeId = sections[0] ? sections[0].id : "home";
      const offset = y + 130;
      for (const sec of sections) {
        if (sec.offsetTop <= offset) activeId = sec.id;
      }
      navLinks.forEach((link) => {
        const target = link.getAttribute("href").slice(1);
        link.classList.toggle("active", target === activeId);
        if (target === activeId) link.setAttribute("aria-current", "page");
        else link.removeAttribute("aria-current");
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Auto-close mobile nav collapse on link click
    const navCollapseEl = document.getElementById("navbarMain");
    if (navCollapseEl && window.bootstrap) {
      const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navCollapseEl, { toggle: false });
      navCollapseEl.querySelectorAll("a.nav-link").forEach((link) => {
        link.addEventListener("click", () => {
          if (navCollapseEl.classList.contains("show")) bsCollapse.hide();
        });
      });
    }

    if (backToTop) {
      backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  // ------------------------------------------------------------------
  // 4. SCROLL REVEAL
  // ------------------------------------------------------------------
  let revealObserver = null;
  function initReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
    );
    items.forEach((el) => revealObserver.observe(el));
  }

  // Helper to build visual thumbnail (shows real image when PNG/JPG exists, clean PDF emblem otherwise)
  function buildThumbHtml(item, labelFallback) {
    const file = item.file || "";
    const isImage = /\.(png|jpe?g|webp)$/i.test(file);
    const title = item.title || item.role || "";
    const issuer = item.org || item.issuer || labelFallback || "";
    if (isImage) {
      return `<img src="${escapeHtml(file)}" alt="${escapeHtml(title)} certificate" loading="lazy" />`;
    }
    const isPink = item.accent === "pink" || (item.tier && item.tier !== "Professional");
    const emblemClass = isPink ? "cert-emblem pink" : "cert-emblem";
    const hint = file ? "Verified PDF · Click to preview" : (item.verifyNote || "Verified on resume");
    return `
      <div class="${emblemClass}">
        <div class="cert-emblem-icon"><i class="${escapeHtml(item.icon || "fa-solid fa-certificate")}" aria-hidden="true"></i></div>
        <span class="cert-emblem-issuer">${escapeHtml(issuer)}</span>
        <span class="cert-emblem-hint">${escapeHtml(hint)}</span>
      </div>
    `;
  }

  // ------------------------------------------------------------------
  // 5. RENDER INTERNSHIPS
  // ------------------------------------------------------------------
  function renderInternships() {
    const grid = document.getElementById("internshipsGrid");
    if (!grid || typeof INTERNSHIPS_DATA === "undefined") return;

    grid.innerHTML = INTERNSHIPS_DATA.map((item, idx) => {
      const tags = item.tech
        .map((t, i) => `<span class="tech-tag ${i % 2 === 1 ? "pink" : ""}">${escapeHtml(t)}</span>`)
        .join("");
      const thumbHtml = buildThumbHtml(item, item.org);
      const btnLabel = item.file ? "View Certificate" : "Verification Info";

      return `
        <div class="col-md-6 col-lg-4 reveal reveal-delay-${(idx % 3) + 1}">
          <article class="internship-card">
            <div class="internship-thumb" role="button" tabindex="0"
                 data-lightbox-type="internship" data-item-id="${escapeHtml(item.id)}"
                 aria-label="Preview certificate for ${escapeHtml(item.role)}">
              ${thumbHtml}
            </div>
            <div class="internship-org">${escapeHtml(item.org)}</div>
            <h3 class="internship-role">${escapeHtml(item.role)}</h3>
            <div class="internship-duration">
              <i class="fa-regular fa-calendar" aria-hidden="true"></i>
              ${escapeHtml(item.duration)}
            </div>
            <p class="internship-desc">${escapeHtml(item.description)}</p>
            <div class="tech-tags">${tags}</div>
            <button type="button" class="btn-brand-outline btn-sm-pill mt-auto align-self-start"
                    data-lightbox-type="internship" data-item-id="${escapeHtml(item.id)}">
              <i class="fa-regular fa-file-lines" aria-hidden="true"></i>
              ${btnLabel}
            </button>
          </article>
        </div>
      `;
    }).join("");
  }

  // ------------------------------------------------------------------
  // 6. RENDER PROJECTS + FILTERS + CASE-STUDY MODAL
  // ------------------------------------------------------------------
  function renderProjects(filter = "All") {
    const grid = document.getElementById("projectsGrid");
    if (!grid || typeof PROJECTS_DATA === "undefined") return;

    const filtered =
      filter === "All"
        ? PROJECTS_DATA
        : PROJECTS_DATA.filter((p) => p.categories.includes(filter));

    grid.innerHTML = filtered
      .map((p) => {
        const techHtml = p.techStack
          .slice(0, 6)
          .map((t, i) => `<span class="tech-tag ${i % 3 === 1 ? "pink" : ""}">${escapeHtml(t)}</span>`)
          .join("");

        const demoBtn = p.demoUrl
          ? `<a href="${escapeHtml(p.demoUrl)}" target="_blank" rel="noopener noreferrer"
                class="btn-brand-secondary btn-sm-pill" aria-label="Open live demo for ${escapeHtml(p.shortTitle)}">
               <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i> Live Demo
             </a>`
          : "";

        return `
          <div class="col-md-6 col-xl-4 card-fade-in">
            <article class="project-card">
              <div class="project-media" role="button" tabindex="0"
                   data-project-id="${escapeHtml(p.id)}"
                   aria-label="Open detailed case study for ${escapeHtml(p.shortTitle)}">
                <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.imageAlt)}" loading="lazy" />
                <span class="project-cat-badge">${escapeHtml(p.category)}</span>
                <span class="project-highlight-badge">${escapeHtml(p.badge)}</span>
              </div>
              <div class="project-body">
                <h3 class="project-title">${escapeHtml(p.title)}</h3>
                <p class="project-summary">${escapeHtml(p.summary)}</p>
                <div class="project-problem-line">
                  <strong>Problem:</strong> ${escapeHtml(p.problem)}
                </div>
                <div class="tech-tags">${techHtml}</div>
                <div class="project-actions">
                  <button type="button" class="btn-brand-primary btn-sm-pill" data-project-id="${escapeHtml(p.id)}">
                    <i class="fa-solid fa-circle-info" aria-hidden="true"></i> Details
                  </button>
                  <a href="${escapeHtml(p.repoUrl)}" target="_blank" rel="noopener noreferrer"
                     class="btn-brand-outline btn-sm-pill" aria-label="View ${escapeHtml(p.shortTitle)} on GitHub">
                    <i class="fa-brands fa-github" aria-hidden="true"></i> GitHub
                  </a>
                  ${demoBtn}
                </div>
              </div>
            </article>
          </div>
        `;
      })
      .join("");
  }

  function initProjectFilters() {
    const bar = document.getElementById("projectFilterBar");
    if (!bar) return;
    bar.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      bar.querySelectorAll(".filter-btn").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-pressed", "true");
      renderProjects(btn.dataset.filter);
    });
  }

  function openProjectModal(projectId) {
    const p = PROJECTS_DATA.find((x) => x.id === projectId);
    const modalEl = document.getElementById("projectModal");
    if (!p || !modalEl || !window.bootstrap) return;

    document.getElementById("projectModalTitle").textContent = p.title;
    const featuresHtml = p.features.map((f) => `<li class="mb-1">${escapeHtml(f)}</li>`).join("");
    const techHtml = p.techStack
      .map((t, i) => `<span class="tech-tag ${i % 2 === 1 ? "pink" : ""}">${escapeHtml(t)}</span>`)
      .join("");

    document.getElementById("projectModalBody").innerHTML = `
      <div class="mb-4 rounded-4 overflow-hidden border" style="border-color: var(--border-subtle) !important;">
        <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.imageAlt)}" class="w-100" style="max-height: 310px; object-fit: cover;" />
      </div>
      <div class="row g-3 mb-3">
        <div class="col-md-6">
          <div class="modal-detail-box h-100 mb-0">
            <h6><i class="fa-solid fa-bullseye me-1"></i> Problem Statement</h6>
            <p class="mb-0 small">${escapeHtml(p.problem)}</p>
          </div>
        </div>
        <div class="col-md-6">
          <div class="modal-detail-box pink h-100 mb-0">
            <h6><i class="fa-solid fa-lightbulb me-1"></i> Solution</h6>
            <p class="mb-0 small">${escapeHtml(p.solution)}</p>
          </div>
        </div>
      </div>
      <div class="modal-detail-box">
        <h6><i class="fa-solid fa-list-check me-1"></i> Main Functionalities</h6>
        <ul class="mb-0 ps-3 small">${featuresHtml}</ul>
      </div>
      <div class="row g-3">
        <div class="col-md-6">
          <div class="modal-detail-box mb-0 h-100">
            <h6><i class="fa-solid fa-user-check me-1"></i> Contribution &amp; Verification</h6>
            <p class="mb-0 small">${escapeHtml(p.contribution)}</p>
          </div>
        </div>
        <div class="col-md-6">
          <div class="modal-detail-box pink mb-0 h-100">
            <h6><i class="fa-solid fa-globe me-1"></i> Real-World Applications</h6>
            <p class="mb-0 small">${escapeHtml(p.applications)}</p>
          </div>
        </div>
      </div>
      <div class="mt-4">
        <h6 class="small fw-bold text-uppercase text-green-deep mb-2">Technologies Used</h6>
        <div class="tech-tags mb-0">${techHtml}</div>
      </div>
    `;

    const demoFooter = p.demoUrl
      ? `<a href="${escapeHtml(p.demoUrl)}" target="_blank" rel="noopener noreferrer" class="btn-brand-secondary btn-sm-pill">
           <i class="fa-solid fa-arrow-up-right-from-square"></i> Live Demo
         </a>`
      : "";

    document.getElementById("projectModalFooter").innerHTML = `
      ${demoFooter}
      <a href="${escapeHtml(p.repoUrl)}" target="_blank" rel="noopener noreferrer" class="btn-brand-primary btn-sm-pill">
        <i class="fa-brands fa-github"></i> View Repository
      </a>
      <button type="button" class="btn-brand-outline btn-sm-pill" data-bs-dismiss="modal">Close</button>
    `;

    bootstrap.Modal.getOrCreateInstance(modalEl).show();
  }

  // ------------------------------------------------------------------
  // 7. RENDER ACHIEVEMENTS
  // ------------------------------------------------------------------
  function renderAchievements() {
    const grid = document.getElementById("achievementsGrid");
    if (!grid || typeof ACHIEVEMENTS_DATA === "undefined") return;

    grid.innerHTML = ACHIEVEMENTS_DATA.map((a, idx) => {
      const isImage = a.file && /\.(png|jpe?g|webp)$/i.test(a.file);
      const thumbBlock = isImage
        ? `<div class="achievement-thumb" role="button" tabindex="0"
                data-lightbox-type="achievement" data-item-id="${escapeHtml(a.id)}"
                aria-label="Preview certificate for ${escapeHtml(a.title)}">
             <img src="${escapeHtml(a.file)}" alt="${escapeHtml(a.title)} certificate" loading="lazy" />
           </div>`
        : "";
      const btnText = a.file ? "Preview Certificate" : "Verified Details";
      const actionBtn = a.link
        ? `<a href="${escapeHtml(a.link)}" target="_blank" rel="noopener noreferrer"
              class="btn-brand-outline btn-sm-pill mt-auto align-self-start">
             <i class="fa-brands fa-github" aria-hidden="true"></i> ${escapeHtml(a.linkLabel)}
           </a>`
        : `<button type="button" class="btn-brand-outline btn-sm-pill mt-auto align-self-start"
                   data-lightbox-type="achievement" data-item-id="${escapeHtml(a.id)}">
             <i class="fa-regular fa-eye" aria-hidden="true"></i> ${btnText}
           </button>`;

      return `
        <div class="col-md-6 col-lg-4 reveal reveal-delay-${(idx % 3) + 1}">
          <article class="achievement-card ${a.major ? "major" : ""}">
            ${thumbBlock}
            <div class="achievement-badge-row">
              <div class="achievement-icon"><i class="${escapeHtml(a.icon)}" aria-hidden="true"></i></div>
              <span class="achievement-type-pill">${escapeHtml(a.type)}</span>
            </div>
            <h3 class="achievement-title">${escapeHtml(a.title)}</h3>
            <div class="achievement-org">${escapeHtml(a.org)}</div>
            <p class="achievement-desc">${escapeHtml(a.description)}</p>
            ${actionBtn}
          </article>
        </div>
      `;
    }).join("");
  }

  // ------------------------------------------------------------------
  // 8. RENDER CERTIFICATIONS + FILTERS
  // ------------------------------------------------------------------
  function buildCertCard(c) {
    const isPro = c.tier === "Professional";
    const badgeClass = isPro ? "cert-tier-badge pro" : c.tier === "NPTEL Course" ? "cert-tier-badge pink" : "cert-tier-badge";
    const metaInfo = [c.date, c.grade].filter(Boolean).join(" · ");
    const thumbHtml = buildThumbHtml(c, c.issuer);

    return `
      <div class="col-sm-6 col-lg-4 col-xl-3 card-fade-in">
        <article class="cert-card ${isPro ? "professional" : ""}" role="button" tabindex="0"
                 data-lightbox-type="certificate" data-item-id="${escapeHtml(c.id)}"
                 aria-label="View certificate: ${escapeHtml(c.title)}">
          <div class="cert-thumb">
            ${thumbHtml}
          </div>
          <span class="${badgeClass}">${escapeHtml(c.tier)}</span>
          <h4 class="cert-title">${escapeHtml(c.title)}</h4>
          <div class="cert-issuer">
            ${escapeHtml(c.issuer)}
            ${metaInfo ? `<div class="mt-1 fw-semibold text-green-deep">${escapeHtml(metaInfo)}</div>` : ""}
          </div>
          <div class="cert-footer">
            <span>${escapeHtml(c.category)}</span>
            <span><i class="fa-regular fa-eye me-1" aria-hidden="true"></i>${c.file ? "View" : "Info"}</span>
          </div>
        </article>
      </div>
    `;
  }

  function renderCertifications(filter = "All") {
    const container = document.getElementById("certificationsContainer");
    if (!container || typeof CERTIFICATIONS_DATA === "undefined") return;

    if (filter === "All") {
      const pro = CERTIFICATIONS_DATA.filter((c) => c.tier === "Professional");
      const nptel = CERTIFICATIONS_DATA.filter((c) => c.tier === "NPTEL Course");
      const other = CERTIFICATIONS_DATA.filter(
        (c) => c.tier !== "Professional" && c.tier !== "NPTEL Course"
      );

      container.innerHTML = `
        <h3 class="cert-group-heading">
          <i class="fa-solid fa-award text-green-deep" aria-hidden="true"></i>
          Professional Certifications (${pro.length})
        </h3>
        <div class="row g-3">${pro.map(buildCertCard).join("")}</div>

        <h3 class="cert-group-heading mt-5">
          <i class="fa-solid fa-graduation-cap text-pink-rose" aria-hidden="true"></i>
          NPTEL Course Certificates (${nptel.length})
        </h3>
        <div class="row g-3">${nptel.map(buildCertCard).join("")}</div>

        <h3 class="cert-group-heading mt-5">
          <i class="fa-solid fa-book-open-reader text-green-deep" aria-hidden="true"></i>
          Course Completion &amp; Skill Certificates (${other.length})
        </h3>
        <div class="row g-3">${other.map(buildCertCard).join("")}</div>
      `;
    } else {
      const items = CERTIFICATIONS_DATA.filter((c) => c.category === filter);
      container.innerHTML = items.length
        ? `<div class="row g-3">${items.map(buildCertCard).join("")}</div>`
        : `<p class="text-center text-secondary-custom py-4">No certificates listed in this category yet.</p>`;
    }
  }

  function initCertFilters() {
    const bar = document.getElementById("certFilterBar");
    if (!bar) return;
    bar.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      bar.querySelectorAll(".filter-btn").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-pressed", "true");
      renderCertifications(btn.dataset.filter);
    });
  }

  // ------------------------------------------------------------------
  // 9. CERTIFICATE / ASSET LIGHTBOX MODAL
  // ------------------------------------------------------------------
  async function openLightbox(type, itemId) {
    let record = null;
    if (type === "internship") record = INTERNSHIPS_DATA.find((x) => x.id === itemId);
    else if (type === "achievement") record = ACHIEVEMENTS_DATA.find((x) => x.id === itemId);
    else if (type === "certificate") record = CERTIFICATIONS_DATA.find((x) => x.id === itemId);

    const modalEl = document.getElementById("certificateModal");
    if (!record || !modalEl || !window.bootstrap) return;

    const title = record.title || record.role;
    const issuer = record.org || record.issuer;
    const subtitle = [record.duration || record.tier || record.type, record.date, record.grade].filter(Boolean).join(" · ");
    const file = record.file || "";

    document.getElementById("certificateModalTitle").textContent = title;
    const body = document.getElementById("certificateModalBody");
    const footer = document.getElementById("certificateModalFooter");

    const isFileProtocol = window.location.protocol === "file:";
    const exists = file ? (isFileProtocol ? true : await checkAssetExists(file)) : false;
    if (exists) {
      const isPdf = file.toLowerCase().endsWith(".pdf");
      body.innerHTML = isPdf
        ? `<div class="lightbox-preview-frame p-2"><iframe src="${escapeHtml(file)}" title="${escapeHtml(title)} certificate PDF"></iframe></div>`
        : `<div class="lightbox-preview-frame p-2"><img src="${escapeHtml(file)}" alt="${escapeHtml(title)} certificate" /></div>`;
      footer.innerHTML = `
        <a href="${escapeHtml(file)}" target="_blank" rel="noopener noreferrer" class="btn-brand-primary btn-sm-pill">
          <i class="fa-solid fa-up-right-from-square"></i> Open Original
        </a>
        <a href="${escapeHtml(file)}" download class="btn-brand-secondary btn-sm-pill">
          <i class="fa-solid fa-download"></i> Download
        </a>
        <button type="button" class="btn-brand-outline btn-sm-pill" data-bs-dismiss="modal">Close</button>
      `;
    } else {
      const noteText = record.verifyNote || "Verified on resume; no separate public file attached.";
      body.innerHTML = `
        <div class="lightbox-preview-frame">
          <div class="cert-emblem-icon mb-3" style="width:68px;height:68px;font-size:28px;">
            <i class="${escapeHtml(record.icon || "fa-solid fa-certificate")}" aria-hidden="true"></i>
          </div>
          <h5 class="fw-bold text-green-deep mb-1">${escapeHtml(title)}</h5>
          <p class="mb-1 fw-semibold">${escapeHtml(issuer)}</p>
          ${subtitle ? `<span class="tech-tag pink mb-3">${escapeHtml(subtitle)}</span>` : ""}
          <p class="small text-secondary-custom mb-0" style="max-width:460px;">
            ${escapeHtml(noteText)}
          </p>
        </div>
      `;
      footer.innerHTML = `
        <button type="button" class="btn-brand-outline btn-sm-pill" data-bs-dismiss="modal">Close</button>
      `;
    }

    bootstrap.Modal.getOrCreateInstance(modalEl).show();
  }

  // ------------------------------------------------------------------
  // 10. GLOBAL DELEGATED CLICKS + KEYBOARD ACCESS + RESUME + COPY EMAIL
  // ------------------------------------------------------------------
  function initInteractions() {
    document.addEventListener("click", (e) => {
      const projectTrigger = e.target.closest("[data-project-id]");
      if (projectTrigger) {
        openProjectModal(projectTrigger.dataset.projectId);
        return;
      }

      const lbTrigger = e.target.closest("[data-lightbox-type]");
      if (lbTrigger) {
        openLightbox(lbTrigger.dataset.lightboxType, lbTrigger.dataset.itemId);
        return;
      }

      const resumeTrigger = e.target.closest("[data-resume-download]");
      if (resumeTrigger) {
        e.preventDefault();
        handleResumeDownload();
      }
    });

    // Keyboard activation for clickable cards/thumbnails
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const target = e.target;
      if (target.matches("[data-project-id][role='button']")) {
        e.preventDefault();
        openProjectModal(target.dataset.projectId);
      } else if (target.matches("[data-lightbox-type][role='button']")) {
        e.preventDefault();
        openLightbox(target.dataset.lightboxType, target.dataset.itemId);
      }
    });

    // Copy email button
    const copyBtn = document.getElementById("copyEmailBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(EMAIL_ADDRESS);
          showToast("Email copied: " + EMAIL_ADDRESS);
        } catch {
          showToast("Email: " + EMAIL_ADDRESS);
        }
      });
    }
  }

  async function handleResumeDownload() {
    const isFileProtocol = window.location.protocol === "file:";
    const exists = isFileProtocol ? true : await checkAssetExists(RESUME_PATH);
    if (exists) {
      const a = document.createElement("a");
      a.href = RESUME_PATH;
      a.download = "KOPPULA_LAKSHMI_SOWJANYA_ATS_RESUME.pdf";
      document.body.appendChild(a);
      a.click();
      a.remove();
      showToast("Downloading resume PDF...");
    } else {
      showToast("Resume PDF not found at assets/resume/KOPPULA_LAKSHMI_SOWJANYA_ATS_RESUME.pdf.");
    }
  }

  // Update footer year dynamically
  function setCurrentYear() {
    const el = document.getElementById("currentYear");
    if (el) el.textContent = new Date().getFullYear();
  }

  // Initialize Everything
  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initTyping();
    initNavigation();
    renderInternships();
    renderProjects("All");
    initProjectFilters();
    renderAchievements();
    renderCertifications("All");
    initCertFilters();
    initInteractions();
    setCurrentYear();
    initReveal();
  });
})();
