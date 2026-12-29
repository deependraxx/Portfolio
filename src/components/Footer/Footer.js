import React from "react";
import { FiArrowUp } from "react-icons/fi";
import "./Footer.css";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p className="footer-copy">
          © {new Date().getFullYear()} Deependra Singh
        </p>

        <div className="footer-links">
          <a
            href="https://github.com/deependraxx"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/deependraxx"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a href="mailto:deependrasingh404e@gmail.com">Email</a>
          <button
            type="button"
            onClick={scrollToTop}
            className="back-to-top"
            aria-label="Back to top"
          >
            Top <FiArrowUp size={13} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
