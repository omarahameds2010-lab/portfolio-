/* ============================================================
   Omar Ahmed - portfolio renderer
   No dependencies. All content comes from data/site.json.
   ============================================================ */
(() => {
  "use strict";

  const $ = (selector, context = document) => context.querySelector(selector);
  const $$ = (selector, context = document) => [...context.querySelectorAll(selector)];
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const esc = (value) =>
    String(value ?? "").replace(/[&<>"']/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }[character]));

  const tagList = (tags = []) =>
    tags.map((tag) => `<span class="tag">${esc(tag)}</span>`).join("");

  const extLink = (url, label, className = "text-link") =>
    `<a class="${className}" href="${esc(url)}" target="_blank" rel="noopener">${esc(label)} <span aria-hidden="true">&#8599;</span></a>`;

  const sectionHead = (index, label, titleHtml, desc = "") => `
    <div class="section-head" data-reveal>
      <div>
        <p class="section-label"><span class="section-index">${esc(index)}</span><span>${esc(label)}</span></p>
        <h2 class="section-title">${titleHtml}</h2>
      </div>
      ${desc ? `<p class="section-desc">${desc}</p>` : ""}
    </div>`;

  const initials = (name) => {
    const words = String(name).replace(/[^A-Za-z\u0600-\u06FF ]/g, " ").trim().split(/\s+/).filter(Boolean);
    if (!words.length) return "OA";
    if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
    return (words[0][0] + words[1][0]).toUpperCase();
  };

  const state = { archiveFilter: "all", archiveQuery: "", certFilter: "all" };

  /* ---------------- chrome (works without data) ---------------- */
  const header = $("#siteHeader");
  const progress = $("#scrollProgress");
  const toTop = $("#toTop");
  const menuBtn = $("#menuBtn");
  const mobileMenu = $("#mobileMenu");
  const toastEl = $("#toast");
  let toastTimer;

  function toast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
  }

  async function copyEmail(email) {
    try {
      await navigator.clipboard.writeText(email);
      toast("Email copied");
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  function onScroll() {
    const y = window.scrollY;
    if (header) header.classList.toggle("is-stuck", y > 10);
    if (toTop) toTop.classList.toggle("show", y > 600);
    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = `${max > 0 ? Math.min(100, (y / max) * 100) : 0}%`;
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  toTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" }));

  function setMenu(open) {
    if (!menuBtn || !mobileMenu) return;
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    mobileMenu.hidden = !open;
  }
  menuBtn?.addEventListener("click", () => setMenu(menuBtn.getAttribute("aria-expanded") !== "true"));
  mobileMenu?.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMenu(false);
  });
  window.matchMedia("(min-width: 861px)").addEventListener("change", (event) => {
    if (event.matches) setMenu(false);
  });

  document.addEventListener("click", (event) => {
    const copyBtn = event.target.closest("[data-copy-email]");
    if (copyBtn) copyEmail(copyBtn.dataset.copyEmail);
    if (event.target.closest("[data-top]")) {
      window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
    }
    const archiveBtn = event.target.closest("#archiveFilters .filter-btn");
    if (archiveBtn) {
      state.archiveFilter = archiveBtn.dataset.filter;
      applyArchive();
    }
    const certBtn = event.target.closest("#certFilters .filter-btn");
    if (certBtn) {
      state.certFilter = certBtn.dataset.filter;
      applyCertificates();
    }
  });

  document.addEventListener("input", (event) => {
    if (event.target.id === "archiveSearch") {
      state.archiveQuery = event.target.value;
      applyArchive();
    }
  });

  /* ---------------- rendering ---------------- */
  function render(data) {
    const { hero, about, flagship, caseStudy, research, projects, notes, certificates, experience, skills, languages, events, contact, footer } = data;

    /* nav */
    const navMarkup = (item, index) =>
      `<a class="${index !== undefined ? "mobile-link" : "nav-link"}" href="#${esc(item.id)}" data-nav="${esc(item.id)}"><span>${esc(item.label)}</span>${index !== undefined ? `<span>${String(index + 1).padStart(2, "0")}</span>` : ""}</a>`;
    if ($("#primaryNav")) $("#primaryNav").innerHTML = data.nav.map((item) => navMarkup(item)).join("");
    if ($("#mobileNav")) $("#mobileNav").innerHTML = data.nav.map((item, index) => navMarkup(item, index)).join("");

    /* hero */
    const heroSection = $("#home");
    if (heroSection) {
      const heroStats = hero.stats.map((stat) => ({
        ...stat,
        value: stat.compute === "certificates" ? String(certificates.items.length) : stat.value,
      }));
      heroSection.innerHTML = `
        <div class="hero-inner">
          <div class="hero-copy">
            <p class="eyebrow" data-reveal><span class="eyebrow-line" aria-hidden="true"></span>${esc(hero.eyebrow)}</p>
            <h1 class="hero-name" data-reveal>
              <span class="name-first">${esc(hero.nameFirst)}</span>
              <span class="name-last">${esc(hero.nameLast)}</span>
            </h1>
            <p class="hero-tagline" data-reveal>${hero.taglineHtml}</p>
            <p class="hero-sub" data-reveal>${esc(hero.sub)}</p>
            <div class="hero-actions" data-reveal>
              ${hero.actions.map((action) => `
                <a class="btn ${action.style === "primary" ? "btn-primary" : "btn-ghost"}" href="${esc(action.href)}"${action.download ? " download" : ""}>
                  <span>${esc(action.label)}</span>
                  <span class="arrow" aria-hidden="true">${action.download ? "&#8595;" : action.style === "primary" ? "&#8594;" : "&#8599;"}</span>
                </a>`).join("")}
            </div>
            <ul class="hero-chips" data-reveal>
              ${hero.chips.map((chip) => `<li class="chip">${esc(chip)}</li>`).join("")}
            </ul>
          </div>
          <div class="hero-aside">
            <div class="hero-plate" data-reveal aria-hidden="true">
              <span class="plate-tick t1"></span><span class="plate-tick t2"></span>
              <span class="plate-tick t3"></span><span class="plate-tick t4"></span>
              <div class="plate-inner">
                <span class="plate-kicker">${esc(hero.location)}</span>
                <span class="plate-mark">OA</span>
                <span class="plate-arabic arabic">${esc(hero.arabic)}</span>
                <span class="plate-foot">PORTFOLIO &#183; MMXXVI</span>
              </div>
            </div>
            <p class="hero-meta" data-reveal>
              <span class="status-row"><span class="status-dot" aria-hidden="true"></span>${esc(hero.status)}</span>
              <span>${esc(hero.location)}</span>
            </p>
          </div>
        </div>
        <div class="hero-stats" data-reveal>
          ${heroStats.map((stat) => `<div class="hero-stat"><b>${esc(stat.value)}</b><span>${esc(stat.label)}</span></div>`).join("")}
        </div>`;
    }

    /* marquee */
    const marqueeGroup = data.marquee.map((item) => `<span>${esc(item)}</span>`).join("");
    if ($("#marqueeTrack")) {
      $("#marqueeTrack").innerHTML = `<div class="marquee-group">${marqueeGroup}</div><div class="marquee-group" aria-hidden="true">${marqueeGroup}</div>`;
    }

    /* about */
    const aboutSection = $("#about");
    if (aboutSection) {
      aboutSection.innerHTML = `<div class="wrap">
        ${sectionHead("01", about.label, about.titleHtml)}
        <div class="about-grid">
          <div class="about-copy" data-reveal>
            ${about.paragraphs.map((paragraph) => `<p>${esc(paragraph)}</p>`).join("")}
            <blockquote class="pull-quote">${esc(about.pullQuote)}</blockquote>
          </div>
          <ol class="timeline" data-reveal>
            ${about.timeline.map((item) => `
              <li class="timeline-item">
                <span class="timeline-year">${esc(item.year)}</span>
                <div class="timeline-copy"><strong>${esc(item.title)}</strong><p>${esc(item.desc)}</p></div>
              </li>`).join("")}
          </ol>
        </div>
      </div>`;
    }

    /* flagship */
    const workSection = $("#work");
    if (workSection) {
      workSection.innerHTML = `<div class="wrap">
        ${sectionHead("02", flagship.label, flagship.titleHtml, esc(flagship.desc))}
        ${flagship.cards.map((card) => `
          <article class="flagship" data-reveal>
            <div class="flagship-head">
              <p class="kicker">${esc(card.kicker)}</p>
              <h3 class="flagship-name">${esc(card.name)}</h3>
              <p class="flagship-sub">${esc(card.subtitle)}</p>
            </div>
            <div class="flagship-body">
              <div class="flagship-main">
                <p class="flagship-desc">${esc(card.desc)}</p>
                <ul class="point-list">
                  ${card.points.map((point, index) => `<li><span aria-hidden="true">${String(index + 1).padStart(2, "0")}</span><div>${esc(point)}</div></li>`).join("")}
                </ul>
              </div>
              <div class="flagship-side">
                <div class="metric-stack">
                  ${card.metrics.map((metric) => `<div class="metric"><b>${esc(metric.value)}</b><span>${esc(metric.label)}</span></div>`).join("")}
                </div>
                <div class="tag-row">${tagList(card.stack)}</div>
                ${(card.links || []).map((link) => extLink(link.url, link.label)).join("")}
              </div>
            </div>
          </article>`).join("")}
      </div>`;
    }

    /* case study */
    const caseSection = $("#case-study");
    if (caseSection && caseStudy) {
      caseSection.innerHTML = `<div class="wrap">
        ${sectionHead("03", caseStudy.label, caseStudy.titleHtml, esc(caseStudy.desc))}
        <article class="case-study" data-reveal>
          <div class="case-intro">
            <p class="case-context">${esc(caseStudy.context)}</p>
            <p class="case-lede">${esc(caseStudy.lead)}</p>
          </div>
          <div class="case-pillars">
            ${caseStudy.pillars.map((pillar, index) => `
              <div class="case-pillar">
                <span class="case-index" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span>
                <h3>${esc(pillar.title)}</h3>
                <p>${esc(pillar.body)}</p>
              </div>`).join("")}
          </div>
          <div class="case-lower">
            <div class="case-notes">
              <div class="case-note-block">
                <p class="case-subhead">Product principles</p>
                <ul class="case-principles">${caseStudy.principles.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>
              </div>
              <div class="case-note-block">
                <p class="case-subhead">${esc(caseStudy.limitsTitle)}</p>
                <ul class="case-limits">${caseStudy.limits.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>
              </div>
            </div>
            <div class="case-side">
              <div class="metric-stack">
                ${caseStudy.metrics.map((metric) => `<div class="metric"><b>${esc(metric.value)}</b><span>${esc(metric.label)}</span></div>`).join("")}
              </div>
              <div class="tag-row">${tagList(caseStudy.stack)}</div>
            </div>
          </div>
        </article>
      </div>`;
    }

    /* research - behind a flag */
    const researchSection = $("#research");
    if (researchSection) {
      if (research && research.enabled) {
        researchSection.hidden = false;
        researchSection.innerHTML = `<div class="wrap">
          ${sectionHead("04", research.label, research.titleHtml, esc(research.desc))}
          <div class="research-list" data-reveal>
            ${research.items.map((item) => `
              <article class="research-item">
                <div>
                  <h3>${item.url ? `<a href="${esc(item.url)}" target="_blank" rel="noopener">${esc(item.title)}</a>` : esc(item.title)}</h3>
                  <p>${esc(item.type)}</p>
                </div>
                <span class="tag">${esc(item.status)}</span>
              </article>`).join("")}
          </div>
        </div>`;
      } else {
        researchSection.hidden = true;
      }
    }

    /* projects */
    const projectsSection = $("#projects");
    if (projectsSection) {
      const spans = ["span-7", "span-5", "span-5", "span-7", "span-6", "span-6"];
      projectsSection.innerHTML = `<div class="wrap">
        ${sectionHead("05", projects.label, projects.titleHtml, esc(projects.desc))}
        <div class="featured-grid">
          ${projects.featured.map((project, index) => `
            <article class="project-card ${spans[index % spans.length]}" data-reveal>
              <div class="project-top">
                <span class="project-index">${esc(project.index)}</span>
                <span class="project-cat">${esc(project.category)}</span>
              </div>
              ${project.image ? `<div class="project-media"><img src="${esc(project.image)}" alt="${esc(project.name)} preview" loading="lazy" decoding="async" /></div>` : ""}
              <h3 class="project-name">${esc(project.name)}</h3>
              <p class="project-desc">${esc(project.desc)}</p>
              <div class="project-foot">
                <div class="tag-row">${tagList(project.tags)}</div>
                ${project.url ? extLink(project.url, project.linkLabel, "project-link") : ""}
              </div>
            </article>`).join("")}
        </div>

        <div class="archive-block">
          <div class="archive-head" data-reveal>
            <h3>${projects.archiveTitleHtml}</h3>
            <p>${esc(projects.archiveDesc)}</p>
          </div>
          <div class="archive-toolbar" data-reveal>
            <label class="search-box">
              <span class="sr-only">Search projects</span>
              <svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path></svg>
              <input type="search" id="archiveSearch" placeholder="Search projects, stacks, keywords..." autocomplete="off" spellcheck="false" />
            </label>
            <div class="filter-row" id="archiveFilters" role="group" aria-label="Filter archive">
              ${projects.filters.map((filter) => `<button class="filter-btn" type="button" data-filter="${esc(filter.id)}" aria-pressed="${filter.id === "all"}">${esc(filter.label)}</button>`).join("")}
            </div>
            <span class="archive-count" id="archiveCount" aria-live="polite"></span>
          </div>
          <div class="archive-list" id="archiveList">
            ${projects.archive.map((project) => {
              const search = `${project.name} ${project.desc} ${project.tags.join(" ")}`.toLowerCase();
              const tags = `<span class="archive-tags">${project.tags.slice(0, 3).map((tag) => `<span>${esc(tag)}</span>`).join("")}</span>`;
              if (project.url && project.live) {
                return `<div class="archive-row has-actions" data-cats="${esc(project.cats.join(" "))}" data-search="${esc(search)}">
                  <span class="archive-mark" aria-hidden="true">${esc(project.mark)}</span>
                  <span class="archive-main">
                    <span class="archive-name">${esc(project.name)}</span>
                    <span class="archive-desc">${esc(project.desc)}</span>
                  </span>
                  ${tags}
                  <span class="archive-actions">
                    <a href="${esc(project.live)}" target="_blank" rel="noopener">Live <span aria-hidden="true">&#8599;</span></a>
                    <a href="${esc(project.url)}" target="_blank" rel="noopener">Code <span aria-hidden="true">&#8599;</span></a>
                  </span>
                </div>`;
              }
              const inner = `
                <span class="archive-mark" aria-hidden="true">${esc(project.mark)}</span>
                <span class="archive-main">
                  <span class="archive-name">${esc(project.name)}</span>
                  <span class="archive-desc">${esc(project.desc)}</span>
                </span>
                ${tags}
                <span class="archive-arrow" aria-hidden="true">${project.url ? "&#8599;" : "&#183;"}</span>`;
              return project.url
                ? `<a class="archive-row" href="${esc(project.url)}" target="_blank" rel="noopener" data-cats="${esc(project.cats.join(" "))}" data-search="${esc(search)}">${inner}</a>`
                : `<div class="archive-row" data-cats="${esc(project.cats.join(" "))}" data-search="${esc(search)}">${inner}</div>`;
            }).join("")}
          </div>
          <p class="archive-empty" id="archiveEmpty" hidden>Nothing matched that search. Try a different keyword.</p>
        </div>
      </div>`;
    }

    /* notes */
    const notesSection = $("#notes");
    if (notesSection && notes) {
      notesSection.innerHTML = `<div class="wrap">
        ${sectionHead("06", notes.label, notes.titleHtml, esc(notes.desc))}
        <div class="notes-list" data-reveal>
          ${notes.items.map((note, index) => `
            <details class="note">
              <summary>
                <span class="note-index" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span>
                <span class="note-main">
                  <span class="note-title">${esc(note.title)}</span>
                  <span class="note-summary">${esc(note.summary)}</span>
                </span>
                <span class="note-tag">${esc(note.tag)}</span>
                <span class="note-arrow" aria-hidden="true"></span>
              </summary>
              <div class="note-body">
                ${note.body.map((paragraph) => `<p>${esc(paragraph)}</p>`).join("")}
              </div>
            </details>`).join("")}
        </div>
      </div>`;
    }

    /* certificates - newest first */
    const certSection = $("#certificates");
    if (certSection) {
      const monthIndex = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 };
      const certTime = (value) => {
        const match = String(value || "").match(/(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\s+(\d{4})/i);
        return match ? Number(match[2]) * 12 + monthIndex[match[1].slice(0, 3).toLowerCase()] : -1;
      };
      const sortedCertificates = [...certificates.items].sort((a, b) => certTime(b.date) - certTime(a.date));
      certSection.innerHTML = `<div class="wrap">
        ${sectionHead("07", certificates.label, certificates.titleHtml, esc(certificates.desc))}
        <div class="cert-toolbar" data-reveal>
          <div class="filter-row" id="certFilters" role="group" aria-label="Filter certificates">
            ${certificates.filters.map((filter) => `<button class="filter-btn" type="button" data-filter="${esc(filter.id)}" aria-pressed="${filter.id === "all"}">${esc(filter.label)}</button>`).join("")}
          </div>
          <span class="cert-count" id="certCount" aria-live="polite">${certificates.items.length} on record</span>
        </div>
        <div class="cert-grid" id="certGrid">
          ${sortedCertificates.map((certificate) => {
            const cats = certificate.cats.join(" ");
            return `<article class="cert-card" data-cats="${esc(cats)}" data-reveal>
              <div class="cert-media">
                ${certificate.image
                  ? `<img src="${esc(certificate.image)}" alt="Certificate: ${esc(certificate.title)}" loading="lazy" decoding="async" />`
                  : `<span class="cert-mono" aria-hidden="true">${esc(initials(certificate.issuer))}</span>`}
                <span class="cert-issuer-mark" aria-hidden="true">${esc(certificate.issuer.split(" - ")[0])}</span>
              </div>
              <div class="cert-body">
                <p class="cert-issuer">${esc(certificate.issuer)}</p>
                <h3 class="cert-title">${esc(certificate.title)}</h3>
                <p class="cert-meta">${esc(certificate.date)}</p>
                ${certificate.credential ? `<p class="cert-id">ID &#183; ${esc(certificate.credential)}</p>` : ""}
                ${certificate.verify ? `<a class="cert-verify" href="${esc(certificate.verify)}" target="_blank" rel="noopener">Verify &#8599;</a>` : ""}
              </div>
            </article>`;
          }).join("")}
        </div>
      </div>`;
    }

    /* experience */
    const experienceSection = $("#experience");
    if (experienceSection) {
      experienceSection.innerHTML = `<div class="wrap">
        ${sectionHead("08", experience.label, experience.titleHtml)}
        <ol class="xp-list">
          ${experience.items.map((item) => `
            <li class="xp-row" data-reveal>
              <span class="xp-period">${esc(item.period)}</span>
              <div>
                <h3 class="xp-role">${esc(item.role)}</h3>
                <p class="xp-org">${esc(item.org)}</p>
                <p class="xp-desc">${esc(item.desc)}</p>
              </div>
            </li>`).join("")}
        </ol>
        ${events && events.length ? `<div class="events-strip" data-reveal>
          ${events.map((event) => `<div class="event-card"><span class="event-name">${esc(event.name)}</span><span class="event-meta">${esc(event.meta)}</span><span class="event-role">${esc(event.role)}</span></div>`).join("")}
        </div>` : ""}
      </div>`;
    }

    /* skills */
    const skillsSection = $("#skills");
    if (skillsSection) {
      skillsSection.innerHTML = `<div class="wrap">
        ${sectionHead("09", skills.label, skills.titleHtml, esc(skills.desc))}
        <div class="skills-grid" data-reveal>
          ${skills.groups.map((group) => `
            <div class="skill-group">
              <h3>${esc(group.name)}</h3>
              <ul class="skill-tags">${group.items.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>
            </div>`).join("")}
        </div>
        <div class="language-strip" data-reveal>
          <span class="kicker">Languages</span>
          <div class="language-row">${languages.map((language) => `<span><b>${esc(language.name)}</b>${esc(language.level)}</span>`).join("")}</div>
        </div>
      </div>`;
    }

    /* contact */
    const contactSection = $("#contact");
    if (contactSection) {
      contactSection.innerHTML = `<div class="contact-card" data-reveal>
        <p class="section-label"><span class="section-index">10</span><span>${esc(contact.label)}</span></p>
        <h2 class="contact-title">${contact.titleHtml}</h2>
        <p class="contact-desc">${esc(contact.desc)}</p>
        <div class="contact-actions">
          <a class="btn btn-primary" href="mailto:${esc(contact.email)}"><span>Send an email</span><span class="arrow" aria-hidden="true">&#8599;</span></a>
          <button class="btn btn-ghost" type="button" data-copy-email="${esc(contact.email)}">Copy email</button>
        </div>
        <div class="contact-links">
          ${contact.links.map((link) => `<a href="${esc(link.url)}" target="_blank" rel="noopener">${esc(link.label)} &#8599;</a>`).join("")}
          <a href="mailto:${esc(contact.email)}">${esc(contact.email)}</a>
        </div>
        <p class="contact-location"><i class="dot" aria-hidden="true"></i>${esc(contact.location)}</p>
      </div>`;
    }

    /* footer */
    const footerEl = $("#footer");
    if (footerEl) {
      footerEl.innerHTML = `
        <div class="footer-top">
          <div class="footer-brand">
            <span class="brand-mark" aria-hidden="true">OA</span>
            <div><strong>Omar Ahmed</strong><p>${esc(footer.tagline)}</p></div>
          </div>
          <div class="footer-links">
            <a href="https://github.com/omarahameds2010-lab" target="_blank" rel="noopener">GitHub</a>
            <a href="https://www.linkedin.com/in/omar-ase" target="_blank" rel="noopener">LinkedIn</a>
            <a href="mailto:${esc(contact.email)}">Email</a>
            <button type="button" data-top>Back to top</button>
          </div>
        </div>
        <p class="footer-colophon">${esc(footer.colophon)}</p>
        <p class="footer-copy">&#169; ${new Date().getFullYear()} Omar Ahmed. ${esc(footer.rights)}</p>`;
    }

    applyArchive();
    applyCertificates();
  }

  function applyArchive() {
    const rows = $$("#archiveList .archive-row");
    if (!rows.length) return;
    const query = state.archiveQuery.trim().toLowerCase();
    let visible = 0;
    rows.forEach((row) => {
      const categories = (row.dataset.cats || "").split(" ");
      const matchesCategory = state.archiveFilter === "all" || categories.includes(state.archiveFilter);
      const matchesQuery = !query || (row.dataset.search || "").includes(query);
      row.hidden = !(matchesCategory && matchesQuery);
      if (!row.hidden) visible += 1;
    });
    const count = $("#archiveCount");
    if (count) count.textContent = `${visible} ${visible === 1 ? "project" : "projects"}`;
    const empty = $("#archiveEmpty");
    if (empty) empty.hidden = visible !== 0;
    $$("#archiveFilters .filter-btn").forEach((button) =>
      button.setAttribute("aria-pressed", String(button.dataset.filter === state.archiveFilter)));
  }

  function applyCertificates() {
    const cards = $$("#certGrid .cert-card");
    if (!cards.length) return;
    let visible = 0;
    cards.forEach((card) => {
      const categories = (card.dataset.cats || "").split(" ");
      const show = state.certFilter === "all" || categories.includes(state.certFilter);
      card.hidden = !show;
      if (show) visible += 1;
    });
    const count = $("#certCount");
    if (count) count.textContent = `${visible} of ${cards.length} shown`;
    $$("#certFilters .filter-btn").forEach((button) =>
      button.setAttribute("aria-pressed", String(button.dataset.filter === state.certFilter)));
  }

  /* ---------------- reveal & scroll spy ---------------- */
  function setupReveals() {
    const elements = $$("[data-reveal]");
    if (!("IntersectionObserver" in window) || prefersReduced) {
      elements.forEach((element) => element.classList.add("in-view"));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -6% 0px" });
    elements.forEach((element) => observer.observe(element));
  }

  function setupSpy() {
    if (!("IntersectionObserver" in window)) return;
    const links = $$(".nav-link[data-nav]");
    if (!links.length) return;
    const sections = links
      .map((link) => document.getElementById(link.dataset.nav))
      .filter(Boolean);
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => link.classList.toggle("active", link.dataset.nav === entry.target.id));
      });
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
    sections.forEach((section) => observer.observe(section));
  }

  /* ---------------- boot ---------------- */
  async function boot() {
    try {
      const response = await fetch("data/site.json", { cache: "no-store" });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      if (data.meta?.title) document.title = data.meta.title;
      render(data);
      setupReveals();
      setupSpy();
    } catch (error) {
      console.error("Could not load data/site.json", error);
      const main = $("#main");
      if (main) {
        main.insertAdjacentHTML("afterbegin",
          `<div class="wrap"><p class="load-error">The site content could not be loaded. If you are opening this file directly, serve it over HTTP instead (for example <code>python -m http.server</code>). On GitHub Pages it loads normally.</p></div>`);
      }
    }
  }

  boot();
})();
