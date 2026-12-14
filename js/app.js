(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function showToast(msg) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // ---------- Theme Toggle ----------
  const htmlEl = document.documentElement;
  const savedTheme = localStorage.getItem("sunil_portfolio_theme") || "dark";
  htmlEl.setAttribute("data-theme", savedTheme);

  $("#themeToggle")?.addEventListener("click", () => {
    const next = htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
    htmlEl.setAttribute("data-theme", next);
    localStorage.setItem("sunil_portfolio_theme", next);
    showToast(`Switched to ${next === "dark" ? "Dark" : "Light"} theme`);
  });

  // ---------- Mobile Navigation ----------
  const navLinks = $("#navLinks");
  const mobileBtn = $("#mobileMenuBtn");
  mobileBtn?.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    mobileBtn.setAttribute("aria-expanded", String(open));
  });
  $$("#navLinks a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks?.classList.remove("open");
      mobileBtn?.setAttribute("aria-expanded", "false");
    });
  });

  // ---------- Role Rotator & Hero Summary ----------
  const heroSummary = $("#heroSummary");
  if (heroSummary) heroSummary.textContent = data.profile.summary;

  const roleEl = $("#roleRotator");
  if (roleEl && data.profile.roles?.length) {
    let idx = 0;
    setInterval(() => {
      idx = (idx + 1) % data.profile.roles.length;
      roleEl.style.opacity = "0";
      roleEl.style.transform = "translateY(4px)";
      setTimeout(() => {
        roleEl.textContent = data.profile.roles[idx];
        roleEl.style.opacity = "1";
        roleEl.style.transform = "translateY(0)";
      }, 220);
    }, 3200);
  }

  // ---------- Copy Email ----------
  $$(".copy-email-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const email = btn.dataset.email || data.profile.email;
      try {
        await navigator.clipboard.writeText(email);
        showToast(`Copied ${email} to clipboard`);
      } catch {
        showToast(`Email: ${email}`);
      }
    });
  });

  // ---------- Technical Skills (Resume Categories) ----------
  const skillFilters = $("#skillFilters");
  const skillsGrid = $("#skillsGrid");
  const categories = ["All", ...data.skills.map((s) => s.category)];

  function renderSkills(filter = "All") {
    if (!skillsGrid) return;
    const groups = filter === "All" ? data.skills : data.skills.filter((g) => g.category === filter);
    skillsGrid.innerHTML = groups
      .map(
        (group) => `
      <div class="skill-group-card">
        <h3>${escapeHtml(group.category)}</h3>
        <div class="skill-chips-wrap">
          ${group.items.map((item) => `<span class="skill-chip">${escapeHtml(item)}</span>`).join("")}
        </div>
      </div>`
      )
      .join("");
  }

  if (skillFilters) {
    skillFilters.innerHTML = categories
      .map(
        (cat, idx) => `
      <button type="button" class="filter-btn ${idx === 0 ? "active" : ""}" data-cat="${escapeHtml(cat)}">
        ${escapeHtml(cat)}
      </button>`
      )
      .join("");

    $$(".filter-btn", skillFilters).forEach((btn) => {
      btn.addEventListener("click", () => {
        $$(".filter-btn", skillFilters).forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderSkills(btn.dataset.cat);
      });
    });
    renderSkills("All");
  }

  // ---------- Projects Section with Interactive Detail Tabs ----------
  function renderProjectTabContent(proj, tabName) {
    if (tabName === "workflow") {
      return `
        <div class="workflow-grid">
          ${proj.tabs.workflow
            .map(
              (w) => `
            <div class="workflow-step">
              <strong>${escapeHtml(w.step)}</strong>
              <p>${escapeHtml(w.desc)}</p>
            </div>`
            )
            .join("")}
        </div>`;
    }
    if (tabName === "results") {
      return `
        <div class="results-list">
          ${proj.tabs.results
            .map(
              (r) => `
            <div class="result-row">
              <strong>${escapeHtml(r.metric)}</strong>
              <span>${escapeHtml(r.value)}</span>
            </div>`
            )
            .join("")}
        </div>`;
    }
    return `
      <ul class="highlights-list">
        ${proj.tabs.overview.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
      </ul>`;
  }

  const projectsContainer = $("#projectsContainer");
  if (projectsContainer) {
    projectsContainer.innerHTML = data.projects
      .map(
        (proj) => `
      <article class="project-card" data-project-id="${proj.id}">
        <div class="project-top">
          <div>
            <div class="project-badges">
              <span class="project-num">PROJECT ${escapeHtml(proj.number)}</span>
              <span class="project-status">${escapeHtml(proj.status)}</span>
              <span class="mono-pill">${escapeHtml(proj.tag)}</span>
            </div>
            <h3 class="project-title">${escapeHtml(proj.title)}</h3>
            <p class="project-subtitle">${escapeHtml(proj.summary)}</p>
          </div>
          <div class="project-actions">
            <button type="button" class="btn btn-primary btn-sm open-project-modal" data-id="${proj.id}">
              <span>Project Details</span>
            </button>
            <a href="${escapeHtml(proj.repoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
              <span>GitHub &#8599;</span>
            </a>
            ${
              proj.liveUrl
                ? `<a href="${escapeHtml(proj.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm"><span>Live Demo &#8599;</span></a>`
                : ""
            }
          </div>
        </div>

        <div class="project-metrics-grid">
          ${proj.metrics
            .map(
              (m) => `
            <div class="p-metric">
              <strong>${escapeHtml(m.value)}</strong>
              <span>${escapeHtml(m.label)}</span>
            </div>`
            )
            .join("")}
        </div>

        <div class="project-tabs" role="tablist">
          <button type="button" class="project-tab-btn active" data-proj="${proj.id}" data-tab="overview">Overview</button>
          <button type="button" class="project-tab-btn" data-proj="${proj.id}" data-tab="workflow">How It Works</button>
          <button type="button" class="project-tab-btn" data-proj="${proj.id}" data-tab="results">Key Results</button>
        </div>

        <div class="project-tab-panel" id="tabPanel-${proj.id}">
          ${renderProjectTabContent(proj, "overview")}
        </div>

        <div class="tech-stack-row">
          ${proj.techTags.map((t) => `<span class="tech-pill">${escapeHtml(t)}</span>`).join("")}
        </div>
      </article>`
      )
      .join("");

    $$(".project-tab-btn", projectsContainer).forEach((btn) => {
      btn.addEventListener("click", () => {
        const proj = data.projects.find((p) => p.id === btn.dataset.proj);
        const panel = $(`#tabPanel-${btn.dataset.proj}`);
        if (!proj || !panel) return;

        const card = btn.closest(".project-card");
        $$(".project-tab-btn", card).forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        panel.innerHTML = renderProjectTabContent(proj, btn.dataset.tab);
      });
    });

    $$(".open-project-modal", projectsContainer).forEach((btn) => {
      btn.addEventListener("click", () => openProjectModal(btn.dataset.id));
    });
  }

  function openProjectModal(projectId) {
    const proj = data.projects.find((p) => p.id === projectId);
    const modal = $("#projectModal");
    if (!proj || !modal) return;

    $("#modalProjectBadge").textContent = `${proj.tag} · ${proj.status}`;
    $("#modalProjectTitle").textContent = proj.title;

    $("#modalProjectBody").innerHTML = `
      <p style="color:var(--text-muted); margin-top:0;">${escapeHtml(proj.summary)}</p>
      <div class="project-actions" style="margin-bottom:18px;">
        <a href="${escapeHtml(proj.repoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Open GitHub &#8599;</a>
        ${
          proj.liveUrl
            ? `<a href="${escapeHtml(proj.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">Open Live Demo &#8599;</a>`
            : ""
        }
      </div>

      <h4 style="margin:0 0 10px; font-family:var(--font-mono); font-size:0.8rem; color:var(--accent);">KEY HIGHLIGHTS</h4>
      <ul class="highlights-list" style="margin-bottom:18px;">
        ${proj.tabs.overview.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
      </ul>

      <h4 style="margin:0 0 10px; font-family:var(--font-mono); font-size:0.8rem; color:var(--accent);">WORKFLOW</h4>
      <div class="workflow-grid" style="margin-bottom:18px;">
        ${proj.tabs.workflow
          .map(
            (w) => `
          <div class="workflow-step">
            <strong>${escapeHtml(w.step)}</strong>
            <p>${escapeHtml(w.desc)}</p>
          </div>`
          )
          .join("")}
      </div>

      <h4 style="margin:0 0 10px; font-family:var(--font-mono); font-size:0.8rem; color:var(--accent);">RESULTS &amp; METRICS</h4>
      <div class="results-list" style="margin-bottom:18px;">
        ${proj.tabs.results
          .map(
            (r) => `
          <div class="result-row">
            <strong>${escapeHtml(r.metric)}</strong>
            <span>${escapeHtml(r.value)}</span>
          </div>`
          )
          .join("")}
      </div>

      <div class="tech-stack-row" style="margin-top:0; padding-top:14px;">
        ${proj.techTags.map((t) => `<span class="tech-pill">${escapeHtml(t)}</span>`).join("")}
      </div>
    `;

    openModal(modal);
  }

  // ---------- Experience & Education (Matches Resume) ----------
  const expList = $("#experienceList");
  if (expList) {
    expList.innerHTML = data.experience
      .map(
        (exp) => `
      <div class="resume-entry">
        <div class="resume-entry-top">
          <strong>${escapeHtml(exp.role)}</strong>
          <span>${escapeHtml(exp.period)}</span>
        </div>
        <div class="resume-entry-sub">${escapeHtml(exp.company)} &middot; ${escapeHtml(exp.location)}</div>
        <ul>${exp.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>
      </div>`
      )
      .join("");
  }

  const eduList = $("#educationList");
  if (eduList) {
    eduList.innerHTML = data.education
      .map(
        (edu) => `
      <div class="resume-entry">
        <div class="resume-entry-top">
          <strong>${escapeHtml(edu.degree)}</strong>
          <span>${escapeHtml(edu.period)}</span>
        </div>
        <div class="resume-entry-sub">${escapeHtml(edu.institution)} &middot; ${escapeHtml(edu.score)}</div>
      </div>`
      )
      .join("");
  }

  // ---------- Print & Modals ----------
  function openModal(modal) {
    modal?.classList.add("open");
    modal?.setAttribute("aria-hidden", "false");
  }

  function closeModal(modal) {
    modal?.classList.remove("open");
    modal?.setAttribute("aria-hidden", "true");
  }

  $$(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal(backdrop);
    });
  });

  $("#closeProjectModal")?.addEventListener("click", () => closeModal($("#projectModal")));
  $("#closeResumeModal")?.addEventListener("click", () => closeModal($("#resumeModal")));
  $("#closePhotoModal")?.addEventListener("click", () => closeModal($("#photoModal")));
  $("#closeCmdModal")?.addEventListener("click", () => closeModal($("#cmdModal")));

  $("#openResumeModalBtn")?.addEventListener("click", () => openModal($("#resumeModal")));
  $("#openResumeModalBtn2")?.addEventListener("click", () => openModal($("#resumeModal")));

  // ---------- Interactive Portrait (3D Tilt, Sheen & Lightbox) ----------
  const portraitCard = $("#portraitCard");
  const portraitFrame = $("#portraitFrame");
  const portraitSheen = $("#portraitSheen");
  const photoModal = $("#photoModal");

  if (portraitCard && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    portraitCard.addEventListener("mousemove", (e) => {
      const rect = portraitCard.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const rotateY = (x - 0.5) * 6;
      const rotateX = (0.5 - y) * 6;
      portraitCard.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
      if (portraitSheen) {
        portraitSheen.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
        portraitSheen.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
      }
    });

    portraitCard.addEventListener("mouseleave", () => {
      portraitCard.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
    });
  }

  portraitFrame?.addEventListener("click", () => openModal(photoModal));
  portraitFrame?.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openModal(photoModal);
    }
  });

  // ---------- Command Palette (Ctrl+K) ----------
  const cmdModal = $("#cmdModal");
  const cmdInput = $("#cmdSearchInput");
  const cmdList = $("#cmdList");

  const commands = [
    { label: "Jump to Summary", hint: "#summary", action: () => (location.hash = "#summary") },
    { label: "Jump to Technical Skills", hint: "#skills", action: () => (location.hash = "#skills") },
    { label: "Jump to Projects", hint: "#projects", action: () => (location.hash = "#projects") },
    { label: "Open Text-to-SQL GenAI RAG Details", hint: "Project 01", action: () => openProjectModal("text2sql-genai") },
    { label: "Open RAG Question Answering Details", hint: "Project 02", action: () => openProjectModal("rag-qa-system") },
    { label: "Open Heart Disease Prediction Details", hint: "Project 03", action: () => openProjectModal("heart-disease-ml") },
    { label: "Jump to Experience & Education", hint: "#experience", action: () => (location.hash = "#experience") },
    { label: "View Resume PDF", hint: "Modal", action: () => openModal($("#resumeModal")) },
    { label: "Toggle Dark / Light Theme", hint: "Theme", action: () => $("#themeToggle")?.click() },
    { label: "Copy Email (sunilshelke4803@gmail.com)", hint: "Clipboard", action: () => $(".copy-email-btn")?.click() }
  ];

  function renderCommands(query = "") {
    if (!cmdList) return;
    const q = query.trim().toLowerCase();
    const filtered = commands.filter((c) => c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q));
    cmdList.innerHTML = filtered.length
      ? filtered
          .map(
            (c) => `
          <button type="button" class="cmd-item">
            <span>${escapeHtml(c.label)}</span>
            <small>${escapeHtml(c.hint)}</small>
          </button>`
          )
          .join("")
      : `<div style="padding:14px; color:var(--text-muted); font-size:0.86rem;">No matching commands.</div>`;

    $$(".cmd-item", cmdList).forEach((btn, i) => {
      btn.addEventListener("click", () => {
        closeModal(cmdModal);
        filtered[i].action();
      });
    });
  }

  function openCmdPalette() {
    renderCommands("");
    openModal(cmdModal);
    setTimeout(() => cmdInput?.focus(), 40);
  }

  $("#cmdTrigger")?.addEventListener("click", openCmdPalette);
  cmdInput?.addEventListener("input", () => renderCommands(cmdInput.value));

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (cmdModal?.classList.contains("open")) closeModal(cmdModal);
      else openCmdPalette();
    } else if (e.key === "Escape") {
      $$(".modal-backdrop.open").forEach(closeModal);
    }
  });

  // ---------- Contact Form (Direct Delivery to Sunil + Mailto Fallback) ----------
  const contactForm = $("#contactForm");
  const sendMailBtn = $("#sendMailBtn");
  const contactStatus = $("#contactStatus");

  contactForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = $("#senderName").value.trim();
    const email = $("#senderEmail").value.trim();
    const topic = $("#senderTopic").value.trim();
    const msg = $("#senderMessage").value.trim();
    const subjectText = `[Portfolio Inquiry] ${topic} — from ${name}`;

    const triggerMailtoFallback = () => {
      const subject = encodeURIComponent(subjectText);
      const body = encodeURIComponent(`From: ${name} (${email})\n\n${msg}`);
      window.location.href = `mailto:${data.profile.email}?subject=${subject}&body=${body}`;
      showToast("Opening your email client...");
    };

    if (!window.location.protocol.startsWith("http")) {
      triggerMailtoFallback();
      return;
    }

    if (sendMailBtn) {
      sendMailBtn.disabled = true;
      sendMailBtn.querySelector("span").textContent = "Sending...";
    }
    if (contactStatus) {
      contactStatus.className = "contact-status";
      contactStatus.textContent = `Sending message to ${data.profile.email}...`;
    }

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(data.profile.email)}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          name,
          email,
          _replyto: email,
          topic,
          message: msg,
          _subject: subjectText,
          _template: "table",
          _captcha: "false"
        })
      });

      const result = await res.json().catch(() => ({}));
      if (res.ok && result.success !== "false") {
        contactForm.reset();
        if (contactStatus) {
          contactStatus.className = "contact-status success";
          contactStatus.textContent = `Sent directly to ${data.profile.email}!`;
        }
        showToast("Message sent to Sunil!");
      } else {
        throw new Error(result.message || "Delivery failed");
      }
    } catch {
      if (contactStatus) {
        contactStatus.className = "contact-status error";
        contactStatus.textContent = "Direct send unavailable — opening your email app instead.";
      }
      triggerMailtoFallback();
    } finally {
      if (sendMailBtn) {
        sendMailBtn.disabled = false;
        sendMailBtn.querySelector("span").textContent = "Send Email";
      }
    }
  });

  $("#copyInquiryBtn")?.addEventListener("click", async () => {
    const name = $("#senderName").value.trim() || "Hiring Team";
    const email = $("#senderEmail").value.trim() || "Not provided";
    const topic = $("#senderTopic").value.trim() || "AI Engineer Opportunity";
    const msg = $("#senderMessage").value.trim() || "Would love to connect regarding your AI portfolio.";
    const formatted = `To: ${data.profile.email}\nFrom: ${name} (${email})\nSubject: ${topic}\n\n${msg}`;
    try {
      await navigator.clipboard.writeText(formatted);
      showToast("Message copied to clipboard!");
    } catch {
      showToast("Please copy manually from the form.");
    }
  });

  // ---------- Footer Year & Scroll Reveal ----------
  const yearEl = $("#currentYear");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );
  $$(".reveal").forEach((el) => observer.observe(el));

  // ---------- Subtle Interactive Neural Particle Canvas ----------
  const canvas = $("#neuralCanvas");
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (canvas && !prefersReduced) {
    const ctx = canvas.getContext("2d");
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    const pointer = { x: -9999, y: -9999 };

    window.addEventListener("resize", () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    window.addEventListener("mousemove", (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    });

    const nodeCount = Math.min(44, Math.floor((width * height) / 30000));
    const nodes = Array.from({ length: Math.max(16, nodeCount) }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.8 + 1
    }));

    function tick() {
      ctx.clearRect(0, 0, width, height);
      const isDark = htmlEl.getAttribute("data-theme") !== "light";
      const nodeColor = isDark ? "rgba(56, 189, 248, 0.42)" : "rgba(2, 132, 199, 0.25)";
      const lineBase = isDark ? "56, 189, 248" : "2, 132, 199";

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = nodeColor;
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(${lineBase}, ${(1 - dist / 130) * (isDark ? 0.13 : 0.08)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        const pDist = Math.hypot(n.x - pointer.x, n.y - pointer.y);
        if (pDist < 155) {
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.strokeStyle = `rgba(${lineBase}, ${(1 - pDist / 155) * 0.22})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      requestAnimationFrame(tick);
    }

    tick();
  }
})();
