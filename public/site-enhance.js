

(function () {
  "use strict";

  /* -------------------------
     Utilities
     ------------------------- */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  /* -------------------------
     Reveal + Stagger (IntersectionObserver)
     - automatically adds .in to .reveal and .stagger when they enter viewport
     - small rootMargin to preload animations
     ------------------------- */
  function initReveal() {
    const revealEls = $$(".reveal, .stagger");
    if (!revealEls.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((ent) => {
          if (ent.isIntersecting) {
            ent.target.classList.add("in");
            // if stagger parent, add .in (children will animate by CSS)
            if (ent.target.classList.contains("stagger")) {
              ent.target.classList.add("in");
            }
            // once revealed, unobserve to avoid repeated triggers
            observer.unobserve(ent.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  /* -------------------------
     Counter animation (count-up)
     Uses elements with class .counter and optional data-target attribute.
     If data-target missing, tries parseInt(el.textContent).
     Runs once when element becomes visible.
     ------------------------- */
  function initCounters() {
    const counters = $$(".counter");
    if (!counters.length) return;
    const handler = (el) => {
      if (el.dataset._counted) return;
      el.dataset._counted = "1";

      // parse target
      let target = parseFloat(el.getAttribute("data-target") || el.getAttribute("data-count") || el.textContent || 0);
      if (isNaN(target)) target = 0;
      const duration = 1100; // ms
      const start = 0;
      const startTime = performance.now();

      const fmt = (n) => {
        // integer if target large
        return Math.round(n).toLocaleString();
      };

      function step(now) {
        const t = clamp((now - startTime) / duration, 0, 1);
        // ease out cubic
        const eased = 1 - Math.pow(1 - t, 3);
        const current = start + (target - start) * eased;
        el.textContent = fmt(current);
        if (t < 1) requestAnimationFrame(step);
        else {
          // subtle final bounce
          el.classList.add("count-anim");
          setTimeout(() => el.classList.remove("count-anim"), 700);
        }
      }
      requestAnimationFrame(step);
    };

    // use IO so counters animate when visible
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) handler(en.target);
      });
    }, { threshold: 0.3 });

    counters.forEach((c) => {
      // if element already has numeric text but you want to animate to N set data-target
      if (!c.hasAttribute("data-target") && !isNaN(parseFloat(c.textContent))) {
        c.setAttribute("data-target", c.textContent.trim().replace(/[^\d.]/g, ""));
      }
      io.observe(c);
    });
  }

  /* -------------------------
     Drawer / Toggle bar improvements
     - toggle `.open` on .drawer
     - close on ESC or clicking outside
     - focus trap minimal
     ------------------------- */
  function initDrawer() {
    const btn = $(".toggle-btn");
    const drawer = $(".drawer");
    if (!btn || !drawer) return;

    const closeButtons = drawer.querySelectorAll(".drawer-close, .close-drawer");
    function openDrawer() {
      drawer.classList.add("open");
      document.body.style.overflow = "hidden";
      // focus first focusable element
      setTimeout(() => {
        const f = drawer.querySelector("a, button, input, select, textarea");
        if (f) f.focus();
      }, 120);
    }
    function closeDrawer() {
      drawer.classList.remove("open");
      document.body.style.overflow = "";
      btn.focus();
    }

    btn.addEventListener("click", (e) => {
      e.preventDefault();
      if (drawer.classList.contains("open")) closeDrawer();
      else openDrawer();
    });
    closeButtons.forEach((b) => b.addEventListener("click", closeDrawer));
    // close on outside click
    document.addEventListener("click", (e) => {
      if (!drawer.classList.contains("open")) return;
      const inside = drawer.contains(e.target) || btn.contains(e.target);
      if (!inside) closeDrawer();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("open")) closeDrawer();
    });
  }

  /* -------------------------
     Theme toggle
     - toggles body.light
     - persists to localStorage
     ------------------------- */
  function initThemeToggle() {
    const toggle = $(".theme-toggle");
    if (!toggle) return;
    const key = "kk_theme_pref";

    function applyTheme(pref) {
      if (pref === "light") document.body.classList.add("light");
      else document.body.classList.remove("light");
    }
    // init from storage or system
    const stored = localStorage.getItem(key);
    if (stored) applyTheme(stored);
    else {
      // respect initial class on body if set by server; otherwise use system
      const prefers = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;
      applyTheme(prefers ? "light" : "dark");
    }

    toggle.addEventListener("click", (e) => {
      e.preventDefault();
      const isLight = document.body.classList.toggle("light");
      localStorage.setItem(key, isLight ? "light" : "dark");
      // small pulse for nav
      const nav = document.querySelector("header");
      if (nav) {
        nav.animate([{ transform: "translateY(-2px)" }, { transform: "translateY(0)" }], { duration: 220, easing: "cubic-bezier(.2,.9,.3,1)" });
      }
    });
  }

  /* -------------------------
     Currency switcher
     - expects select#currency (and optional headerCurrency)
     - price elements: .price-amount with data-usd / data-inr / data-eur attributes
     - also updates currency symbol in cards
     ------------------------- */
  function initCurrencySwitcher() {
    const sel = $("#currency") || $(".currency-switch");
    const headerSel = $("#headerCurrency");
    if (!sel && !headerSel) return;

    const mapping = { USD: { sym: "$", attr: "usd" }, INR: { sym: "₹", attr: "inr" }, EUR: { sym: "€", attr: "eur" } };

    function updateAll(currency) {
      // update selects to be consistent
      const items = [sel, headerSel].filter(Boolean);
      items.forEach((s) => {
        try { s.value = currency; } catch (e) {}
      });

      const priceEls = $$(".price-amount");
      priceEls.forEach((el) => {
        // prefer data attributes
        const usd = el.getAttribute("data-usd");
        const inr = el.getAttribute("data-inr");
        const eur = el.getAttribute("data-eur");
        let chosen;
        if (currency === "INR") chosen = inr || usd || eur;
        else if (currency === "EUR") chosen = eur || usd || inr;
        else chosen = usd || inr || eur;
        // format: if numeric, format with separator
        let text = chosen;
        if (chosen && !isNaN(Number(chosen.replace(/[^0-9.-]+/g, "")))) {
          const n = Number(chosen);
          // localized formatting for INR (no decimals)
          if (currency === "INR") text = (n).toLocaleString("en-IN");
          else text = (n).toLocaleString("en-US", { maximumFractionDigits: 2 });
        }
        const sym = (mapping[currency] && mapping[currency].sym) || "";
        // put symbol + value; preserve any small muted approximate text
        // if markup had inner <span class="muted"> we keep it
        const mutedSpan = el.querySelector(".muted");
        if (mutedSpan) {
          // keep muted as is
          el.childNodes.forEach((cn) => {
            if (cn.nodeType === Node.TEXT_NODE) cn.nodeValue = ` ${sym}${text} `;
          });
        } else {
          el.textContent = `${sym}${text}`;
        }
        // add small animation class
        el.classList.add("price-flash");
        setTimeout(() => el.classList.remove("price-flash"), 700);
      });
    }

    // initial guess: use currently selected or browser
    const initial = (sel && sel.value) || (headerSel && headerSel.value) || (() => {
      const userLang = navigator.language || "en-US";
      const region = (userLang.split("-")[1] || "").toUpperCase();
      const map = { IN: "INR", US: "USD", GB: "USD", EU: "EUR", FR: "EUR", DE: "EUR", ES: "EUR" };
      return map[region] || "USD";
    })();

    if (sel) sel.value = initial;
    if (headerSel) headerSel.value = initial;
    updateAll(initial);

    const handle = (e) => {
      const val = e.target ? e.target.value : e;
      updateAll(val);
    };

    if (sel) sel.addEventListener("change", handle);
    if (headerSel) headerSel.addEventListener("change", handle);
  }

  /* -------------------------
     WhatsApp float: update link to requested number
     ------------------------- */
  function initWhatsAppFloat() {
    // prefer the element with class .whatsapp-float or a direct wa link
    const wa = document.querySelector(".whatsapp-float") || document.querySelector('a[href*="wa.me"]');
    const phone = "+919296852141"; // user requested number
    if (!wa) return;
    let anchor = wa.tagName === "A" ? wa : wa.querySelector("a") || null;
    if (!anchor) {
      // create anchor inside float
      anchor = document.createElement("a");
      anchor.setAttribute("target", "_blank");
      anchor.setAttribute("rel", "noopener noreferrer");
      wa.prepend(anchor);
    }
    const text = encodeURIComponent("Hi Khushi, I would like to enquire about a demo.");
    anchor.href = `https://wa.me/${phone.replace(/\D/g, "")}?text=${text}`;
    // adjust visual: ensure icon present (if float is not anchor)
    if (!wa.querySelector("i") && !anchor.querySelector("i")) {
      const i = document.createElement("i");
      i.className = "fab fa-whatsapp";
      anchor.appendChild(i);
    }
    // remove any old number displays and show the requested phone if a span exists
    const spans = wa.querySelectorAll("span.phone");
    spans.forEach((s) => (s.textContent = "+91 9296852141"));
  }

  /* -------------------------
     Chatbot: small on-device Q/A
     - simple keyword matching + simple fallback
     - stores last 6 messages in localStorage (optional)
     ------------------------- */
  function initChatbot() {
    const toggle = $(".chatbot-toggle");
    const win = $(".chatbot-window");
    if (!toggle) {
      // create minimal toggle and window if not present
      createChatbotUI();
    }
    const T = document.querySelector(".chatbot-toggle");
    const W = document.querySelector(".chatbot-window");
    if (!T || !W) return;

    const messagesEl = W.querySelector(".chatbot-messages");
    const input = W.querySelector(".chatbot-input-row input");
    const sendBtn = W.querySelector(".chatbot-input-row button");
    const closeBtn = W.querySelector(".chatbot-close");

    // little knowledge base — extend as needed
    const KB = [
      { q: /demo|free demo|book demo/i, a: "You can book a free 30-minute demo. Click the 'Book Demo' button or send your preferred timezone." },
      { q: /pricing|price|cost/i, a: "Pricing starts from $12/session for classes and $150 for small projects. Use the currency selector to switch currencies." },
      { q: /availability|time|timezone/i, a: "I usually reply within 12–24 hours. Available daily 3 AM — 12 AM IST. Please state your timezone when booking." },
      { q: /stack|technology|tech/i, a: "I focus on Java, Spring Boot, React/Angular, PostgreSQL, APIs and cloud deployments." },
      { q: /contact|whatsapp|phone/i, a: "You can reach me on WhatsApp: +91 9296852141 or email: trustmekhushi07200207@gmail.com" },
      { q: /seo|seo friendly|seo optimization/i, a: "I optimise for SEO: semantic HTML, structured data, fast load, accessible headings and mobile-first design." }
    ];

    function appendMessage(txt, who = "bot") {
      const el = document.createElement("div");
      el.className = `chatbot-msg ${who === "bot" ? "bot" : "user"}`;
      el.textContent = txt;
      messagesEl.appendChild(el);
      messagesEl.scrollTop = messagesEl.scrollHeight + 200;
    }

    function respond(text) {
      // quick exact/keyword matching
      let found = KB.find((k) => k.q.test(text));
      if (found) {
        appendMessage(found.a, "bot");
        return;
      }
      // fallback heuristics
      if (/\bhello|hi\b/i.test(text)) {
        appendMessage("Hi! How can I help today? You can ask about demos, pricing or available slots.", "bot");
        return;
      }
      if (/help|support/i.test(text)) {
        appendMessage("Sure — tell me briefly what you need help with (demo, project quote, or course).", "bot");
        return;
      }
      // final fallback: suggest contact options
      appendMessage("Sorry I didn't understand that. Try: 'pricing', 'book demo', 'availability' or click WhatsApp to chat live.", "bot");
    }

    T.addEventListener("click", (e) => {
      e.preventDefault();
      W.classList.toggle("open");
      if (W.classList.contains("open")) {
        W.style.display = "flex";
        setTimeout(() => input && input.focus(), 150);
      } else {
        W.style.display = "none";
      }
    });

    closeBtn && closeBtn.addEventListener("click", () => {
      W.classList.remove("open");
      W.style.display = "none";
    });

    sendBtn && sendBtn.addEventListener("click", onSend);
    input && input.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter") onSend();
    });

    function onSend() {
      const text = input.value && input.value.trim();
      if (!text) return;
      appendMessage(text, "user");
      input.value = "";
      // small delay to feel conversational
      setTimeout(() => respond(text), 450 + Math.random() * 240);
    }

    // ensure messages scroll to bottom
    messagesEl.addEventListener("DOMNodeInserted", () => {
      messagesEl.scrollTop = messagesEl.scrollHeight;
    });

    // create dialog with some greeting
    if (!messagesEl.querySelector(".chatbot-msg")) {
      setTimeout(() => appendMessage("Hello! I'm Khushi's assistant bot — ask about demos, pricing or availability.", "bot"), 700);
    }
  }

  // create chatbot UI if not found (helps if user hasn't added markup)
  function createChatbotUI() {
    const body = document.body;
    const wrapper = document.createElement("div");
    wrapper.innerHTML = `
      <button class="chatbot-toggle" aria-label="Open chat">💬</button>
      <div class="chatbot-window" style="display:none">
        <div class="chatbot-header">
          <div>Chat help</div>
          <button class="chatbot-close" aria-label="Close chat">✕</button>
        </div>
        <div class="chatbot-messages" role="log" aria-live="polite"></div>
        <div class="chatbot-input-row">
          <input placeholder="Ask about pricing, demo or availability" />
          <button>Send</button>
        </div>
      </div>
    `;
    body.appendChild(wrapper);
  }

  /* -------------------------
     Accessibility: small skip link enhancement & keyboard nav
     ------------------------- */
  function initA11yExtras() {
    // ensure first meaningful focusable element is the nav CTA
    const skip = document.createElement("a");
    skip.href = "#main";
    skip.textContent = "Skip to content";
    skip.className = "sr-only";
    document.body.prepend(skip);
  }

  /* -------------------------
     Init all
     ------------------------- */
  function initAll() {
    try {
      initReveal();
      initCounters();
      initDrawer();
      initThemeToggle();
      initCurrencySwitcher();
      initWhatsAppFloat();
      initChatbot();
      initA11yExtras();
      // small UI smoothing after init
      setTimeout(() => {
        // trigger reveal on elements already in view
        document.querySelectorAll(".reveal.in, .stagger.in").forEach((el) => el.classList.add("in"));
      }, 500);
    } catch (err) {
      // fail silently but log for debugging
      console.error("siteEnhance init error:", err);
    }
  }

  // run when DOM ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAll);
  } else {
    initAll();
  }

})();
