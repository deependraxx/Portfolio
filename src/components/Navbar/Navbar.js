import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FiSun, FiMoon, FiMenu, FiX, FiArrowUpRight } from "react-icons/fi";
import resumePdf from "../../Assets/resume.pdf";
import "./Navbar.css";

const NAV_ITEMS = [
  { label: "Work", sectionId: "projects", route: "/projects" },
  { label: "About", sectionId: "about", route: "/about" },
  { label: "Skills", sectionId: "skills", route: "/skills" },
  { label: "Contact", sectionId: "contact", route: "/contact" },
];

function Navbar({ isDarkMode, toggleTheme }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname, location.hash]);

  const handleNavClick = (e, item) => {
    setIsMenuOpen(false);
    if (location.pathname === "/") {
      e.preventDefault();
      const target = document.getElementById(item.sectionId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
      window.history.replaceState(null, "", `/#${item.sectionId}`);
    } else {
      e.preventDefault();
      navigate(item.route);
    }
  };

  return (
    <header className={`site-header ${isScrolled ? "is-scrolled" : ""}`}>
      <div className="container nav-inner">
        <Link
          to="/"
          className="nav-brand"
          aria-label="Deependra Singh Home"
          onClick={() => {
            setIsMenuOpen(false);
            if (location.pathname === "/") {
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
        >
          <span className="brand-mark">DS</span>
          <span className="brand-name">Deependra Singh</span>
        </Link>

        <nav className="nav-desktop" aria-label="Primary navigation">
          <ul className="nav-links">
            {NAV_ITEMS.map((item) => {
              const isActive = location.pathname === item.route;
              return (
                <li key={item.sectionId}>
                  <a
                    href={`/#${item.sectionId}`}
                    onClick={(e) => handleNavClick(e, item)}
                    className={`nav-link ${isActive ? "is-active" : ""}`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
            <li>
              <a
                href={resumePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="nav-link nav-link-external"
              >
                Resume <FiArrowUpRight size={13} aria-hidden="true" />
              </a>
            </li>
          </ul>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            onClick={toggleTheme}
            className="icon-button"
            aria-label={
              isDarkMode ? "Switch to light mode" : "Switch to dark mode"
            }
            title={isDarkMode ? "Light mode" : "Dark mode"}
          >
            {isDarkMode ? <FiSun size={16} /> : <FiMoon size={16} />}
          </button>

          <button
            type="button"
            className="icon-button mobile-menu-toggle"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <FiX size={18} /> : <FiMenu size={18} />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="mobile-drawer" role="dialog" aria-label="Mobile menu">
          <div className="container">
            <ul className="mobile-nav-list">
              {NAV_ITEMS.map((item) => (
                <li key={item.sectionId}>
                  <a
                    href={`/#${item.sectionId}`}
                    onClick={(e) => handleNavClick(e, item)}
                    className="mobile-nav-link"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={resumePdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mobile-nav-link"
                >
                  Resume <FiArrowUpRight size={15} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/deependraxx"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mobile-nav-link"
                >
                  GitHub <FiArrowUpRight size={15} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
