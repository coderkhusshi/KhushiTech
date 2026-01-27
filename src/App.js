import React, { useEffect, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import { initUIHandlers } from "./utils/uiHandler"; // 👈 our new helper
import "./index.css";
import ChatBot from "./components/ChatBot";
// top imports
import ChatSupport from "./components/ChatSupport";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import About from "./components/About";
import Services from "./components/Services";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Pricing from "./components/Pricing";
import BookSection from "./components/BookSection";
import FeedbackSection from "./components/FeedbackSection";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [showBack, setShowBack] = useState(false);
  const progressRef = useRef(null);

  useEffect(() => {
   
initUIHandlers();

    
    
  
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      const pct = total ? (window.scrollY / total) * 100 : 0;
      if (progressRef.current) progressRef.current.style.width = pct + "%";
      setShowBack(window.scrollY > 400);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
   <Helmet>
  <html lang="en" />
  <title>Khushi Kumari — Java Full Stack Developer & Instructor</title>
  <meta
    name="description"
    content="Java Full Stack Developer (Capgemini) & Instructor. Spring Boot, React/Angular, PostgreSQL, real-world projects, and 1:1 mentorship."
  />
  <meta
    name="keywords"
    content="Khushi Kumari, Java Full Stack Developer, Spring Boot, React, Angular, PostgreSQL, freelance, mentor, web development classes"
  />
  <meta name="author" content="Khushi Kumari" />
  <meta name="robots" content="index,follow" />
  <link rel="canonical" href="https://khushikumari.dev" />

  <meta property="og:type" content="website" />
  <meta
    property="og:title"
    content="Khushi Kumari — Java Full Stack Developer & Instructor"
  />
  <meta
    property="og:description"
    content="Book a free demo class or request project help. 3+ years at Capgemini, project-first teaching style."
  />
  <meta
    property="og:image"
    content="https://i.pravatar.cc/800?img=3"
  />
  <meta property="og:url" content="https://khushikumari.dev" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta
    name="twitter:title"
    content="Khushi Kumari — Java Full Stack Developer & Instructor"
  />
  <meta
    name="twitter:description"
    content="Hands-on Java full stack development & mentorship. Book your free demo."
  />

  {/* you can also keep your JSON-LD structured data script here */}
</Helmet>


      {/* Scroll Progress */}
      <div
        id="scrollProgress"
        ref={progressRef}
        style={{
          position: "fixed",
          left: 0,
          top: 0,
          height: 3,
          width: 0,
          zIndex: 250,
          background:
            "linear-gradient(90deg,var(--cta-start,#00ffd6),var(--cta-end,#a6ff00))",
        }}
      />

      {/* Global UI */}
      <Header />
      <main id="home" className="container">
        <HeroSection />
        <About />
        <Services />
        <Projects />
        <Experience />
        <Pricing />
        <BookSection />
        <FeedbackSection />
        <FAQ />
        <Contact />
      </main>
<a
  href="https://wa.me/919296852141?text=Hi%20Khushi%2C%20I%20need%20help%20with%20classes%20or%20projects."
  className="whatsapp-float"
  target="_blank"
  rel="noopener noreferrer"
>
  <i className="fab fa-whatsapp" />
  <span>Chat on WhatsApp</span>
</a>
<ChatBot />
      <Footer />
      <ChatSupport /> 



      {/* Back to Top */}
      {showBack && (
        <button
          id="backTop"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="back-to-top"
          style={{
            position: "fixed",
            right: 18,
            bottom: 125,
            background:
              "linear-gradient(90deg,var(--cta-start,#a6ff00),var(--cta-end,#00ffd6))",
            color: "#041018",
            borderRadius: "50%",
            width: 48,
            height: 48,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 8px 28px rgba(0,0,0,0.3)",
            zIndex: 999,
            cursor: "pointer",
          }}
        >
          ↑
        </button>
      )}
    </>
  );
}
