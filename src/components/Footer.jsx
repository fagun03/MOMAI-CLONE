import React from "react";
import "../styles/footer.css";

export default function Footer() {
  return (
    <footer className="footer-section">
      <hr className="footer-divider-top" />

      <div className="footer-top">
        <p className="footer-logo">MOMAI GEMS</p>

        <nav className="footer-nav">
          <a href="#collections" className="footer-link">COLLECTIONS</a>
          <a href="#bespoke" className="footer-link">BESPOKE</a>
          <a href="#heritage" className="footer-link">HERITAGE</a>
          <a href="#journal" className="footer-link">JOURNAL</a>
          <a href="#care" className="footer-link">CARE</a>
          <a href="#privacy" className="footer-link">PRIVACY</a>
        </nav>

        <div className="footer-social">
          <a href="#instagram" className="footer-social-link">INSTAGRAM</a>
          <a href="#pinterest" className="footer-social-link">PINTEREST</a>
        </div>
      </div>

      <hr className="footer-divider" />

      <div className="footer-bottom">
        <p className="footer-copyright">© 2026 MOMAI GEMS · CRAFTED BEYOND TIME</p>
        <p className="footer-tagline">BESPOKE JEWELLERY ATELIER</p>
      </div>
    </footer>
  );
}
