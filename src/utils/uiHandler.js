// src/utils/uiHandler.js
export function initUIHandlers() {
  const root = document.documentElement;

  /* -------------------------
     Theme init
     ------------------------- */
  try {
    const stored = localStorage.getItem("theme");
    if (stored) {
      root.setAttribute("data-theme", stored);
    } else {
      const prefersDark =
        window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: dark)").matches;
      root.setAttribute("data-theme", prefersDark ? "dark" : "light");
    }
  } catch (e) {
    /* ignore */
  }

  /* -------------------------
     Theme toggle button
     ------------------------- */
  const modeToggle = document.getElementById("modeToggle");
  if (modeToggle) {
    modeToggle.addEventListener("click", () => {
      const cur = root.getAttribute("data-theme");
      const next = cur === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("theme", next);
      modeToggle.textContent = next === "dark" ? "🌙" : "☀️";
    });
  }

  /* -------------------------
     Drawer open/close
     ------------------------- */
  const drawer = document.getElementById("drawer");
  const openBtn = document.getElementById("openMenu");
  const closeBtn = document.getElementById("closeMenu");

  if (openBtn && drawer) {
    openBtn.addEventListener("click", () => {
      drawer.classList.add("open");
      drawer.setAttribute("aria-hidden", "false");
    });
  }

  if (closeBtn && drawer) {
    closeBtn.addEventListener("click", () => {
      drawer.classList.remove("open");
      drawer.setAttribute("aria-hidden", "true");
    });
  }

  if (drawer) {
    drawer
      .querySelectorAll("a")
      .forEach((a) =>
        a.addEventListener("click", () => drawer.classList.remove("open"))
      );
  }

  /* -------------------------
     Scroll progress & back to top
     ------------------------- */
  const progress = document.getElementById("scrollProgress");
  const backTop = document.getElementById("backTop");

  function onScroll() {
    const doc = document.documentElement;
    const scrolled = doc.scrollTop || document.body.scrollTop;
    const total = doc.scrollHeight - doc.clientHeight;
    const pct = total > 0 ? (scrolled / total) * 100 : 0;

    if (progress) progress.style.width = pct + "%";
    if (backTop) backTop.style.display = scrolled > 400 ? "flex" : "none";
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (backTop) {
    backTop.addEventListener("click", () =>
      window.scrollTo({ top: 0, behavior: "smooth" })
    );
  }

  /* -------------------------
     Reveal on scroll
     ------------------------- */
  const reveals = document.querySelectorAll(".reveal");
  if (reveals.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    reveals.forEach((r) => io.observe(r));
  }

  return {};
}
