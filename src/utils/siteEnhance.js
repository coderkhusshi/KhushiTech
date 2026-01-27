

(function () {
  "use strict";

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  /* -------------------------
     Reveal + Stagger
     ------------------------- */
  function initReveal() {
    const els = $$(".reveal, .stagger");
    if (!els.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    els.forEach((el) => io.observe(el));
  }

  /* -------------------------
     Counters
     ------------------------- */
  function initCounters() {
    const counters = $$(".counter");
    if (!counters.length) return;

    const animate = (el) => {
      if (el.dataset._done) return;
      el.dataset._done = "1";

      let target = parseInt(el.dataset.target || el.textContent || 0, 10);
      if (isNaN(target)) target = 0;

      const duration = 1000;
      const start = performance.now();

      function step(now) {
        const t = clamp((now - start) / duration, 0, 1);
        const val = Math.floor(target * (1 - Math.pow(1 - t, 3)));
        el.textContent = val.toLocaleString();
        if (t < 1) requestAnimationFrame(step);
      }

      requestAnimationFrame(step);
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && animate(e.target));
      },
      { threshold: 0.3 }
    );

    counters.forEach((c) => io.observe(c));
  }

  /* -------------------------
     Drawer
     ------------------------- */
  function initDrawer() {
    const btn = $(".toggle-btn");
    const drawer = $(".drawer");
    if (!btn || !drawer) return;

    const close = () => {
      drawer.classList.remove("open");
      document.body.style.overflow = "";
    };

    btn.addEventListener("click", () => {
      drawer.classList.toggle("open");
      document.body.style.overflow = drawer.classList.contains("open")
        ? "hidden"
        : "";
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") close();
    });
  }

  /* -------------------------
     Theme Toggle
     ------------------------- */
  function initThemeToggle() {
    const btn = $(".theme-toggle");
    if (!btn) return;

    const key = "kk_theme_pref";
    const stored = localStorage.getItem(key);
    if (stored === "light") document.body.classList.add("light");

    btn.addEventListener("click", () => {
      const light = document.body.classList.toggle("light");
      localStorage.setItem(key, light ? "light" : "dark");
    });
  }

  /* -------------------------
     WhatsApp Float
     ------------------------- */
  function initWhatsApp() {
    const wa = $(".whatsapp-float");
    if (!wa) return;

   wa.href =
  "https://wa.me/919296852141?text=" +
  encodeURIComponent("Hi Khushi, I am interested in classes or a project enquiry.");

  }

  /* -------------------------
     Chatbot (unchanged)
     ------------------------- */
  function initChatbot() {
    const toggle = $(".chatbot-toggle");
    const win = $(".chatbot-window");
    if (!toggle || !win) return;

    toggle.addEventListener("click", () => {
      win.classList.toggle("open");
      win.style.display = win.classList.contains("open") ? "flex" : "none";
    });
  }

  function initAll() {
    initReveal();
    initCounters();
    initDrawer();
    initThemeToggle();
    initWhatsApp();
    initChatbot();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAll);
  } else {
    initAll();
  }
})();
