import React from "react";
import { FiArrowUpRight } from "react-icons/fi";
import resumePdf from "../../Assets/resume.pdf";
import "./About.css";

const EXPERIENCE = [
  {
    period: "Aug 2024",
    role: "AI Intern",
    org: "IBM · Lucknow",
    summary:
      "Developed and deployed machine learning models, including a customer segmentation model, applying predictive analysis to real datasets.",
  },
  {
    period: "Aug – Sep 2023",
    role: "Machine Learning Intern",
    org: "IBM Developer Skills Network",
    summary:
      "Built and evaluated regression, classification, and clustering models in Python to extract actionable insights.",
  },
];

const CERTIFICATIONS = [
  "Data Science 101 — IBM Developer Skills Network",
  "Introduction to Generative AI — Google Cloud",
  "Prompt Engineering — Google Cloud",
  "Python — Guvi",
];

function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="section-eyebrow">About</p>
            <h2 className="section-title">Engineering with clarity &amp; rigor</h2>
          </div>
          <a
            href={resumePdf}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-link"
          >
            Download Resume <FiArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>

        <div className="about-grid">
          <div className="about-narrative">
            <p>
              I'm Deependra Singh, a Computer Science &amp; Engineering graduate
              based in Lucknow, India. My work sits at the intersection of
              full-stack web engineering, DevOps automation, and applied machine
              learning.
            </p>
            <p>
              I enjoy owning the full software lifecycle — from designing clean
              interfaces and resilient APIs to building CI/CD pipelines,
              containerizing services with Docker, and deploying production
              databases that stay fast and predictable under load.
            </p>
            <p>
              I'm continuously deepening my experience in cloud-native
              infrastructure, Linux systems, and container orchestration with
              the goal of helping teams ship dependable software faster.
            </p>

            <div className="edu-card">
              <span className="meta-label">Education</span>
              <p className="edu-degree">
                B.Tech in Computer Science &amp; Engineering
              </p>
              <p className="edu-meta">
                Shri Ramswaroop Memorial College of Engineering and Management ·
                2021 – 2025
              </p>
            </div>
          </div>

          <div className="about-aside">
            <div className="timeline-block">
              <span className="meta-label">Experience</span>
              <div className="timeline-list">
                {EXPERIENCE.map((item) => (
                  <div className="timeline-item" key={item.role + item.period}>
                    <div className="timeline-header">
                      <h3 className="timeline-role">{item.role}</h3>
                      <span className="timeline-period">{item.period}</span>
                    </div>
                    <p className="timeline-org">{item.org}</p>
                    <p className="timeline-summary">{item.summary}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="certs-block">
              <span className="meta-label">Certifications</span>
              <ul className="certs-list">
                {CERTIFICATIONS.map((cert) => (
                  <li key={cert}>{cert}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
