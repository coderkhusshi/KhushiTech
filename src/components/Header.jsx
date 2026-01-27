// src/components/Header.jsx
import React, { useState, useMemo } from "react";
import { useSettings } from "../contexts/SettingsContext";

const TRANSLATIONS = {
  en: { book: "✨ Book Free Demo", contact: "Contact" },
  hi: { book: "✨ फ्री डेमो बुक करें", contact: "संपर्क" },
  es: { book: "✨ Reservar demo gratis", contact: "Contacto" },
  fr: { book: "✨ Réserver une démo gratuite", contact: "Contact" },
};

export default function Header() {
  const { state, setTheme, setLang, setCurrency } = useSettings();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const t = useMemo(
    () => TRANSLATIONS[state.lang] || TRANSLATIONS.en,
    [state.lang]
  );

  const toggleTheme = () =>
    setTheme(state.theme === "dark" ? "light" : "dark");

  return (
    <>
      <header>
        <div className="nav-bar">
          {/* Left: brand */}
          <div className="nav-left">
            <a className="brand" href="#home">
              <img src="/Media/profilepic.jpg" alt="Khushi" />
              <span>Khushi Kumari</span>
            </a>
          </div>

          {/* Center: nav links (hidden on mobile) */}
          <div className="nav-center">
            <nav className="nav-links" aria-label="Main navigation">
              <a href="#about">About</a>
              <a href="#services">Services</a>
              <a href="#projects">Projects</a>
              <a href="#experience">Experience</a>
              <a href="#pricing">Pricing</a>
              <a href="#book" className="cta">
                {t.book}
              </a>
              <a href="#contact">{t.contact}</a>
            </nav>
          </div>

          {/* Right controls */}
          <div className="right-controls" role="group" aria-label="Controls">
            {/* Language */}
            <div className="select-wrapper">
              <span className="select-label">🌐</span>
              <select
                className="select"
                aria-label="Language"
                value={state.lang}
                onChange={(e) => setLang(e.target.value)}
              >
                <option value="en">EN</option>
                <option value="hi">हिंदी</option>
                <option value="es">ES</option>
                <option value="fr">FR</option>
              </select>
            </div>

            {/* Currency */}
            <select
              className="select"
              aria-label="Currency"
              value={state.currency}
              onChange={(e) => setCurrency(e.target.value)}
              id="headerCurrency"
            >
              <option value="USD">$ USD</option>
              <option value="INR">₹ INR</option>
              <option value="EUR">€ EUR</option>
            </select>

            {/* Theme toggle */}
            <button
              className="theme-toggle"
              aria-label="Toggle theme"
              onClick={toggleTheme}
            >
              {state.theme === "dark" ? "🌙" : "☀️"}
            </button>

            {/* Mobile menu button */}
            <button
              className="toggle-btn"
              aria-label="Open menu"
              onClick={() => setDrawerOpen(true)}
            >
              ☰
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
           <aside
        className={`drawer ${drawerOpen ? "open" : ""}`}
        role="dialog"
        aria-hidden={!drawerOpen}
      >
        <button
          className="drawer-close"
          aria-label="Close menu"
          onClick={() => setDrawerOpen(false)}
        >
          ✕
        </button>

        <a href="#about" onClick={() => setDrawerOpen(false)}>About</a>
        <a href="#services" onClick={() => setDrawerOpen(false)}>Services</a>
        <a href="#projects" onClick={() => setDrawerOpen(false)}>Projects</a>
        <a href="#experience" onClick={() => setDrawerOpen(false)}>Experience</a>
        <a href="#pricing" onClick={() => setDrawerOpen(false)}>Pricing</a>
        <a href="#book" onClick={() => setDrawerOpen(false)}>{t.book}</a>
        <a href="#contact" onClick={() => setDrawerOpen(false)}>{t.contact}</a>

        <div className="drawer-meta">
          <div className="drawer-row">
            <span className="small">Language</span>
            <select
              value={state.lang}
              onChange={(e) => setLang(e.target.value)}
            >
              <option value="en">EN</option>
              <option value="hi">हिंदी</option>
              <option value="es">ES</option>
              <option value="fr">FR</option>
            </select>
          </div>
          <div className="drawer-row">
            <span className="small">Currency</span>
            <select
              value={state.currency}
              onChange={(e) => setCurrency(e.target.value)}
            >
              <option value="USD">$</option>
              <option value="INR">₹</option>
              <option value="EUR">€</option>
            </select>
          </div>

     <div className="drawer-socials">
  <a
    href="https://www.linkedin.com/in/khushi-kumari-481a3b1a4"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="LinkedIn"
  >
    <i className="fab fa-linkedin-in"></i>
  </a>

  <a
    href="https://github.com/coderkhusshi"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="GitHub"
  >
    <i className="fab fa-github"></i>
  </a>

  <a
    href="https://youtube.com/@rankscodingwalah"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="YouTube"
  >
    <i className="fab fa-youtube"></i>
  </a>

  <a
    href="mailto:trustmekhushi07200207@gmail.com"
    aria-label="Email"
  >
    <i className="fas fa-envelope"></i>
  </a>

  <a
    href="https://wa.me/919296852141"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="WhatsApp"
  >
    <i className="fab fa-whatsapp"></i>
  </a>
</div>

        </div>
      </aside>

    </>
  );
}
