// src/components/Footer.jsx
import React, { useEffect } from "react";

export default function Footer() {
  useEffect(() => {
    const yr = document.getElementById("yr");
    if (yr) yr.textContent = new Date().getFullYear();
  }, []);

  return (
    <footer>
      <div className="container">
        <div className="footer-inner">
          <p>
            &copy; <span id="yr"></span> Khushi Kumari. All rights reserved.
          </p>
          <div className="footer-links">
            <span className="small muted">Privacy</span>
            <span className="small muted">Terms</span>
            <span className="small muted">Refund Policy</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
