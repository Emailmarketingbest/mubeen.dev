/* ==========================================================================
   APP.JS — Executive International UI, Crisp Inline SVG Icons (Zero Emojis),
   Multi-Theme Switcher, 3D Mouse Tilt, 3D Neural Field & Command Palette
   ========================================================================== */

(function () {
  const base = document.body.getAttribute("data-base") || "";
  const activeNav = document.body.getAttribute("data-nav") || "home";
  const p = window.PORTFOLIO_DATA ? window.PORTFOLIO_DATA.profile : null;

  // Crisp Vector SVG Icon Set (Zero Emojis)
  const SVG = {
    sun: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
    moon: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
    menu: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></svg>`,
    search: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`
  };

  // 1. Multi-Theme Initialization
  const validThemes = ["dark", "light", "gold", "emerald"];
  let activeTheme = localStorage.getItem("mm_theme_v2") || "dark";
  if (!validThemes.includes(activeTheme)) activeTheme = "dark";
  document.documentElement.setAttribute("data-theme", activeTheme);

  function setTheme(theme) {
    activeTheme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("mm_theme_v2", theme);
    const sel = document.getElementById("theme-select");
    if (sel) sel.value = theme;
    const btn = document.getElementById("theme-toggle");
    if (btn) btn.innerHTML = theme === "light" ? SVG.moon : SVG.sun;
    window.dispatchEvent(new CustomEvent("mm-theme-change", { detail: theme }));
  }

  // 2. Scroll Progress Bar & 3D Neural Canvas
  const prog = document.createElement("div");
  prog.id = "scroll-progress";
  document.body.prepend(prog);

  const canvas = document.createElement("canvas");
  canvas.id = "bg-3d-canvas";
  document.body.prepend(canvas);

  window.addEventListener("scroll", () => {
    const h = document.documentElement;
    const pct = (h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)) * 100;
    prog.style.width = `${Math.min(100, Math.max(0, pct))}%`;
  }, { passive: true });

  // 3. Render Sticky Glass Header
  const navItems = [
    { key: "home", label: "Home", href: `${base}index.html` },
    { key: "projects", label: "Projects", href: `${base}projects/index.html` },
    { key: "lab", label: "AI Lab", href: `${base}lab/index.html` },
    { key: "experience", label: "Experience", href: `${base}experience/index.html` },
    { key: "certifications", label: "Certifications", href: `${base}certifications/index.html` },
    { key: "toolkit", label: "Toolkit", href: `${base}toolkit/index.html` },
    { key: "cv", label: "CV", href: `${base}cv/index.html` }
  ];

  const headerEl = document.getElementById("site-header");
  if (headerEl) {
    headerEl.className = "site-header";
    headerEl.innerHTML = `
      <div class="container nav-inner">
        <a class="brand" href="${base}index.html">
          <span class="brand-mark">MM</span>
          <span>
            Mubeen Mustafa
            <span class="brand-sub">AI &amp; Automation</span>
          </span>
        </a>
        <nav class="nav-links" aria-label="Primary Navigation">
          ${navItems.map(n => `<a href="${n.href}" class="${n.key === activeNav ? "active" : ""}">${n.label}</a>`).join("")}
        </nav>
        <div class="nav-actions">
          <button class="cmd-trigger" id="open-cmd" type="button" title="Quick Jump (Ctrl+K)">
            ${SVG.search}
            <span>Search</span>
            <span class="kbd">Ctrl K</span>
          </button>
          <select id="theme-select" class="theme-select" aria-label="Select Color Theme" title="Switch Theme">
            <option value="dark">Titanium AI</option>
            <option value="light">Executive Light</option>
            <option value="gold">Obsidian Gold</option>
            <option value="emerald">Neural Emerald</option>
          </select>
          <button class="icon-btn" id="theme-toggle" type="button" title="Toggle Light / Dark Theme" aria-label="Toggle Light or Dark Theme">
            ${activeTheme === "light" ? SVG.moon : SVG.sun}
          </button>
          <button class="icon-btn mobile-toggle" id="mobile-toggle" type="button" aria-label="Menu">${SVG.menu}</button>
        </div>
      </div>
      <div class="mobile-drawer" id="mobile-drawer">
        ${navItems.map(n => `<a href="${n.href}" class="${n.key === activeNav ? "active" : ""}">${n.label}</a>`).join("")}
      </div>
    `;
    const sel = document.getElementById("theme-select");
    sel.value = activeTheme;
    sel.addEventListener("change", e => setTheme(e.target.value));

    document.getElementById("theme-toggle").addEventListener("click", () => {
      setTheme(activeTheme === "light" ? "dark" : "light");
    });

    const mobBtn = document.getElementById("mobile-toggle");
    const mobDrawer = document.getElementById("mobile-drawer");
    if (mobBtn && mobDrawer) {
      mobBtn.addEventListener("click", () => mobDrawer.classList.toggle("open"));
    }
  }

  // 4. Render Footer
  const footerEl = document.getElementById("site-footer");
  if (footerEl && p) {
    footerEl.className = "site-footer";
    footerEl.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div>
            <div class="brand" style="margin-bottom:6px;">
              <span class="brand-mark">MM</span>
              <span>Mubeen Mustafa</span>
            </div>
            <div style="font-size:0.85rem;color:var(--text-muted);">Faisalabad, Pakistan (UTC+5) &bull; +92 341 1677117 &bull; ${p.email}</div>
          </div>
          <div class="footer-links">
            <a href="${base}projects/index.html">Projects</a>
            <a href="${base}lab/index.html">Interactive Lab</a>
            <a href="${base}certifications/index.html">Certifications</a>
            <a href="${base}Mubeen_Mustafa_Executive_CV.pdf" target="_blank">Download CV (PDF)</a>
            <a href="${p.linkedin}" target="_blank" rel="noopener">LinkedIn</a>
          </div>
        </div>
        <div class="footer-note">
          <span>&copy; 2026 Mubeen Mustafa &mdash; AI &amp; Automation Specialist, Python Developer &amp; Customer Support Manager.</span>
          <span>Remote-ready for international engagements (UK, EU, US, GCC &amp; APAC).</span>
        </div>
      </div>
    `;
  }

  // 5. Toast Helper
  const toastEl = document.createElement("div");
  toastEl.className = "mm-toast";
  document.body.appendChild(toastEl);
  let toastTimer = null;
  window.showToast = function (msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
  };

  // 6. 3D Mouse-Tracking Tilt & Dynamic Specular Glare
  function bindTilt(el) {
    if (el.dataset.tiltBound) return;
    el.dataset.tiltBound = "1";
    el.classList.add("tilt-card");
    const maxTilt = el.classList.contains("portrait-card") ? 9 : 5.5;

    el.addEventListener("mousemove", e => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const px = (x / rect.width) - 0.5;
      const py = (y / rect.height) - 0.5;
      const rx = (-py * maxTilt * 2).toFixed(2);
      const ry = (px * maxTilt * 2).toFixed(2);
      el.style.setProperty("--mx", `${x}px`);
      el.style.setProperty("--my", `${y}px`);
      el.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-3px)`;
    });

    el.addEventListener("mouseleave", () => {
      el.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)";
    });
  }

  // 7. Scroll Reveal Observer
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  function enhanceElements() {
    document.querySelectorAll(".portrait-card, .kpi-card, .card, .timeline-item, .pillar-card").forEach(el => {
      bindTilt(el);
      if (!el.classList.contains("reveal") && !el.closest(".hero")) {
        el.classList.add("reveal");
        revealObs.observe(el);
      }
    });
  }

  enhanceElements();
  const domObs = new MutationObserver(() => enhanceElements());
  domObs.observe(document.body, { childList: true, subtree: true });

  // 8. Interactive 3D Mouse-Parallax Neural Particle Field
  const ctx = canvas.getContext("2d");
  let width = 0, height = 0;
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  const pts = Array.from({ length: 46 }, () => ({
    x: Math.random(),
    y: Math.random(),
    z: 0.3 + Math.random() * 0.9,
    vx: (Math.random() - 0.5) * 0.00028,
    vy: (Math.random() - 0.5) * 0.00028
  }));

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener("resize", resize);
  window.addEventListener("mousemove", e => {
    mouse.tx = (e.clientX / Math.max(1, width) - 0.5) * 32;
    mouse.ty = (e.clientY / Math.max(1, height) - 0.5) * 32;
  }, { passive: true });

  function draw3DField() {
    mouse.x += (mouse.tx - mouse.x) * 0.06;
    mouse.y += (mouse.ty - mouse.y) * 0.06;
    ctx.clearRect(0, 0, width, height);

    const style = getComputedStyle(document.documentElement);
    const dotCol = style.getPropertyValue("--particle-color").trim() || "rgba(129,140,248,0.46)";
    const lineCol = style.getPropertyValue("--particle-line").trim() || "rgba(56,189,248,0.14)";

    const screenPts = pts.map(pt => {
      pt.x = (pt.x + pt.vx + 1) % 1;
      pt.y = (pt.y + pt.vy + 1) % 1;
      return {
        sx: pt.x * width + mouse.x * pt.z,
        sy: pt.y * height + mouse.y * pt.z,
        r: 1.4 + pt.z * 1.8
      };
    });

    ctx.strokeStyle = lineCol;
    ctx.lineWidth = 1;
    for (let i = 0; i < screenPts.length; i++) {
      for (let j = i + 1; j < screenPts.length; j++) {
        const dx = screenPts[i].sx - screenPts[j].sx;
        const dy = screenPts[i].sy - screenPts[j].sy;
        if (dx * dx + dy * dy < 17500) {
          ctx.beginPath();
          ctx.moveTo(screenPts[i].sx, screenPts[i].sy);
          ctx.lineTo(screenPts[j].sx, screenPts[j].sy);
          ctx.stroke();
        }
      }
    }

    ctx.fillStyle = dotCol;
    screenPts.forEach(s => {
      ctx.beginPath();
      ctx.arc(s.sx, s.sy, s.r, 0, Math.PI * 2);
      ctx.fill();
    });

    requestAnimationFrame(draw3DField);
  }
  draw3DField();

  // 9. Command Palette (Ctrl+K)
  const cmdItems = [
    ...navItems.map(n => ({ title: n.label, cat: "Page", href: n.href })),
    ...(window.PORTFOLIO_DATA ? window.PORTFOLIO_DATA.labs.map(l => ({ title: l.title, cat: "Interactive Lab", href: `${base}${l.path}` })) : []),
    { title: "Theme: Titanium AI (Dark)", cat: "Theme", action: () => setTheme("dark") },
    { title: "Theme: Executive Light", cat: "Theme", action: () => setTheme("light") },
    { title: "Theme: Obsidian Gold", cat: "Theme", action: () => setTheme("gold") },
    { title: "Theme: Neural Emerald", cat: "Theme", action: () => setTheme("emerald") },
    { title: "Download Executive CV (PDF)", cat: "Download", href: `${base}Mubeen_Mustafa_Executive_CV.pdf` },
    { title: "Download Executive CV (DOCX)", cat: "Download", href: `${base}Mubeen_Mustafa_Executive_CV.docx` },
    { title: "Download Full Toolkit Pack (ZIP)", cat: "Download", href: `${base}docs/Mubeen_AI_Support_Toolkit_Pack.zip` }
  ];

  const backdrop = document.createElement("div");
  backdrop.className = "cmd-backdrop";
  backdrop.id = "cmd-backdrop";
  backdrop.innerHTML = `
    <div class="cmd-modal" role="dialog" aria-label="Quick Navigation">
      <div class="cmd-input-wrap">
        ${SVG.search}
        <input id="cmd-input" type="text" placeholder="Jump to any page, interactive lab, theme, or CV download..." autocomplete="off" />
        <span class="kbd">ESC</span>
      </div>
      <div class="cmd-results" id="cmd-results"></div>
    </div>
  `;
  document.body.appendChild(backdrop);

  const cmdInput = document.getElementById("cmd-input");
  const cmdResults = document.getElementById("cmd-results");

  function closeCmd() { backdrop.classList.remove("open"); }
  function renderCmd(q) {
    const query = (q || "").toLowerCase().trim();
    const filtered = cmdItems.filter(i => i.title.toLowerCase().includes(query) || i.cat.toLowerCase().includes(query));
    cmdResults.innerHTML = filtered.length
      ? filtered.map((i, idx) => `
          <a class="cmd-item" href="${i.href || "#"}" data-idx="${idx}">
            <span class="cmd-item-title">${i.title}</span>
            <span class="cmd-item-cat">${i.cat}</span>
          </a>
        `).join("")
      : `<div style="padding:16px;color:var(--text-muted);font-size:0.88rem;">No matching pages or tools found.</div>`;

    cmdResults.querySelectorAll(".cmd-item").forEach(el => {
      const item = filtered[Number(el.dataset.idx)];
      if (item && item.action) {
        el.addEventListener("click", e => { e.preventDefault(); item.action(); closeCmd(); window.showToast(`Switched to ${item.title.replace("Theme: ", "")}`); });
      }
    });
  }

  function openCmd() {
    backdrop.classList.add("open");
    cmdInput.value = "";
    renderCmd("");
    setTimeout(() => cmdInput.focus(), 30);
  }

  const openBtn = document.getElementById("open-cmd");
  if (openBtn) openBtn.addEventListener("click", openCmd);
  backdrop.addEventListener("click", e => { if (e.target === backdrop) closeCmd(); });
  cmdInput.addEventListener("input", e => renderCmd(e.target.value));
  document.addEventListener("keydown", e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      backdrop.classList.contains("open") ? closeCmd() : openCmd();
    } else if (e.key === "Escape") {
      closeCmd();
    }
  });
})();
