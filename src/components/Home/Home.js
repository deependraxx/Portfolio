import React from "react";
import { FiArrowDownRight, FiArrowUpRight } from "react-icons/fi";
import Projects from "../Projects/Projects";
import About from "../About/About";
import Skills from "../Skills/Skills";
import Contact from "../Contact/Contact";
import resumePdf from "../../Assets/resume.pdf";
import "./Home.css";

function Home() {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <section id="home" className="hero">
        <div className="container hero-inner">
          <div className="hero-status fade-up">
            <span className="status-dot" aria-hidden="true" />
            <span>Lucknow, India · Open to Software &amp; DevOps roles</span>
          </div>

          <h1 className="hero-title fade-up delay-1">
            Deependra Singh
            <span className="hero-title-muted">
              Software engineer building reliable web systems &amp;
              infrastructure.
            </span>
          </h1>

          <p className="hero-description fade-up delay-2">
            I design and ship full-stack applications, automation pipelines, and
            applied ML tools — focused on clean architecture, speed, and
            reliability.
          </p>

          <div className="hero-cta-row fade-up delay-3">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => scrollToSection("projects")}
            >
              View Selected Work <FiArrowDownRight size={16} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => scrollToSection("contact")}
            >
              Get in Touch
            </button>
          </div>

          <div className="hero-links fade-up delay-4">
            <a
              href="https://github.com/deependraxx"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-link"
            >
              GitHub <FiArrowUpRight size={14} aria-hidden="true" />
            </a>
            <span className="link-sep" aria-hidden="true">
              /
            </span>
            <a
              href="https://www.linkedin.com/in/deependraxx"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-link"
            >
              LinkedIn <FiArrowUpRight size={14} aria-hidden="true" />
            </a>
            <span className="link-sep" aria-hidden="true">
              /
            </span>
            <a
              href={resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-link"
            >
              Resume PDF <FiArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <Projects />
      <About />
      <Skills />
      <Contact />
    </>
  );
}

export default Home;
