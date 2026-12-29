import React from "react";
import { FiArrowUpRight } from "react-icons/fi";
import resumePdf from "../../Assets/resume.pdf";
import "./About.css";

const EXPERIENCE = [
  {
    period: "Mar 2026 – Present",
    role: "Graduate Engineer Trainee (Cisco VoIP / Network)",
    org: "HCLTech · Full-time · Lucknow",
    summary:
      "L1 support and CUCM administration across enterprise Cisco Unified Communications (Jabber, Webex, TCT, IP Phones), ServiceNow/ITIL incident & change workflows, SLA reliability, and technical runbooks.",
  },
  {
    period: "Aug 2024",
    role: "AI Intern",
    org: "IBM · Lucknow",
    summary:
      "Developed and evaluated machine learning workflows, including a customer segmentation model (~75% baseline accuracy), applying predictive analysis to real datasets.",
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
  "Cisco Certified Network Associate (CCNA) — Cisco",
  "Prompt Engineering — Google Cloud",
  "Introduction to Generative AI — Google Cloud",
  "Data Science 101 — IBM Developer Skills Network",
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
              I'm Deependra Singh, a <strong>CCNA-certified</strong> engineer
              and Graduate Engineer Trainee at <strong>HCLTech</strong> based in
              Lucknow, India. My work bridges enterprise network reliability,
              AI full-stack web engineering, and applied machine learning.
            </p>
            <p>
              Professionally, I support mission-critical Cisco Unified
              Communications and VoIP infrastructure under ITIL/ServiceNow
              workflows. Outside work, I ship end-to-end web products,
              interactive ML dashboards, and computer vision tooling with clean
              code, containers, and automated CI.
            </p>
            <p>
              I focus on dependable systems, crisp interfaces, and practical
              automation — turning complex technical requirements into reliable
              software people can actually use.
            </p>

            <div className="edu-card">
              <span className="meta-label">Education</span>
              <p className="edu-degree">
                B.Tech in Computer Science &amp; Engineering
              </p>
              <p className="edu-meta">
                Dr. A.P.J. Abdul Kalam Technical University (SRMCEM), Lucknow ·
                2021 – 2025 · CGPA 7.5 / 10
              </p>
              <p className="edu-meta" style={{ marginTop: "8px" }}>
                Intermediate (Class XII) · Kendriya Vidyalaya (KV) · 2020 – 2021
                · 85%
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
