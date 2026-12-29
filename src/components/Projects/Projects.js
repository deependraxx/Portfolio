import React from "react";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import chargebnbCover from "../../Assets/chargebnb-cover.jpg";
import "./Projects.css";

const FEATURED_PROJECT = {
  index: "01",
  category: "Full-Stack Platform · Live",
  title: "ChargeBnB",
  year: "2025",
  description:
    "Peer-to-peer EV charger sharing marketplace built for electric cars and 2-wheelers. Features live geolocation discovery, minimalist Leaflet maps, atomic booking workflows, Razorpay checkout, Resend email alerts, Neon PostgreSQL with Prisma ORM, and Docker-based CI/CD deployment.",
  highlights: [
    "Real session auth with scrypt & HttpOnly cookies",
    "Atomic transactions & HMAC-verified Razorpay payments",
    "Responsive map/list UI deployed on Render + Neon",
  ],
  stack: ["React", "Node.js", "PostgreSQL", "Prisma", "Razorpay", "Docker"],
  liveUrl: "https://chargebnb.onrender.com/",
  githubUrl: "https://github.com/deependraxx/chargebnb",
};

const SECONDARY_PROJECTS = [
  {
    index: "02",
    category: "Computer Vision",
    title: "DristiTracking",
    year: "2026",
    description:
      "Hands-free cursor controller featuring calibrated EAR blink clicks, conflict-free head and hand gesture modes, EMA smoothing, and a minimalist live HUD.",
    stack: ["Python", "OpenCV", "MediaPipe", "PyAutoGUI"],
    githubUrl: "https://github.com/deependraxx/DristiTracking",
  },
  {
    index: "03",
    category: "Machine Learning · Live",
    title: "Customer Segmentation",
    year: "2026",
    description:
      "Interactive K-Means++ segmentation dashboard with live Elbow & Silhouette diagnostics, CSV upload/export, real-time segment predictor, and a leak-free Python pipeline.",
    stack: ["Python", "Scikit-learn", "K-Means++", "JavaScript"],
    liveUrl: "https://deependraxx.github.io/Customer-Segmentation/",
    githubUrl: "https://github.com/deependraxx/Customer-Segmentation",
  },
  {
    index: "04",
    category: "Web App",
    title: "WicketMath",
    year: "2024",
    description:
      "Lightweight cricket calculator for instant run rates, player statistics, and match scenario analysis.",
    stack: ["JavaScript", "HTML", "CSS"],
    liveUrl: "https://deependraxx.github.io/WicketMath/",
    githubUrl: "https://github.com/deependraxx/WicketMath",
  },
];

const ARCHIVE_PROJECTS = [
  {
    title: "HeartDiseasePrediction",
    note: "Interactive L2 Logistic Regression dashboard with ROC curve & threshold tuning",
    stack: "Python · Scikit-learn · JS",
    liveUrl: "https://deependraxx.github.io/HeartDiseasePrediction/",
    githubUrl: "https://github.com/deependraxx/HeartDiseasePrediction",
  },
  {
    title: "ToDoHub",
    note: "Clean task manager with completion tracking and state updates",
    stack: "JavaScript · CSS",
    liveUrl: "https://deependraxx.github.io/ToDoHub/",
    githubUrl: "https://github.com/deependraxx/ToDoHub",
  },
  {
    title: "GlassOfWater",
    note: "Daily hydration tracker built around a 2-litre target goal",
    stack: "JavaScript · HTML/CSS",
    liveUrl: "https://deependraxx.github.io/GlassOfWater/",
    githubUrl: "https://github.com/deependraxx/GlassOfWater",
  },
];

function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="section-eyebrow">Selected Work</p>
            <h2 className="section-title">Things I've built</h2>
            <p className="section-subtitle">
              Production web systems, applied machine learning experiments, and
              developer tools shipped to the web.
            </p>
          </div>
          <a
            href="https://github.com/deependraxx?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-link"
          >
            All repositories <FiArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>

        {/* Flagship Case Card */}
        <article className="featured-card">
          <div className="featured-media">
            <img
              src={chargebnbCover}
              alt="Minimalist home EV charger carport representing ChargeBnB"
              loading="lazy"
            />
          </div>

          <div className="featured-body">
            <div className="card-meta-row">
              <span className="card-index">{FEATURED_PROJECT.index}</span>
              <span className="card-category">
                {FEATURED_PROJECT.category}
              </span>
              <span className="card-year">{FEATURED_PROJECT.year}</span>
            </div>

            <h3 className="featured-title">{FEATURED_PROJECT.title}</h3>
            <p className="featured-description">
              {FEATURED_PROJECT.description}
            </p>

            <ul className="featured-highlights">
              {FEATURED_PROJECT.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <ul className="tag-list">
              {FEATURED_PROJECT.stack.map((tech) => (
                <li className="tag" key={tech}>
                  {tech}
                </li>
              ))}
            </ul>

            <div className="featured-actions">
              <a
                href={FEATURED_PROJECT.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Live Site <FiArrowUpRight size={15} aria-hidden="true" />
              </a>
              <a
                href={FEATURED_PROJECT.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <FiGithub size={15} aria-hidden="true" /> Source Code
              </a>
            </div>
          </div>
        </article>

        {/* Secondary Project Grid */}
        <div className="projects-grid">
          {SECONDARY_PROJECTS.map((project) => (
            <article className="project-card" key={project.title}>
              <div className="card-meta-row">
                <span className="card-index">{project.index}</span>
                <span className="card-category">{project.category}</span>
                <span className="card-year">{project.year}</span>
              </div>

              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>

              <div className="project-footer">
                <ul className="tag-list">
                  {project.stack.map((tech) => (
                    <li className="tag" key={tech}>
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="project-links">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-link"
                    >
                      Live <FiArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  )}
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-link"
                  >
                    Code <FiArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Hairline Archive Index */}
        <div className="archive-block">
          <p className="archive-label">More on GitHub</p>
          <div className="archive-list">
            {ARCHIVE_PROJECTS.map((item) => (
              <div className="archive-row" key={item.title}>
                <div className="archive-main">
                  <span className="archive-title">{item.title}</span>
                  <span className="archive-note">{item.note}</span>
                </div>
                <span className="archive-stack">{item.stack}</span>
                <div className="archive-links">
                  {item.liveUrl && (
                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-link"
                    >
                      Live <FiArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  )}
                  <a
                    href={item.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-link"
                  >
                    Repo <FiArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;
