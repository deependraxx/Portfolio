import React from "react";
import "./Skills.css";

const SKILL_GROUPS = [
  {
    index: "01",
    category: "AI & Applied ML",
    items: [
      "Prompt Engineering",
      "Generative AI Workflows",
      "Scikit-learn",
      "OpenCV & MediaPipe",
      "Pandas & NumPy",
      "K-Means++ & Regression",
    ],
  },
  {
    index: "02",
    category: "Full-Stack Web",
    items: [
      "JavaScript & React",
      "Node.js & Express",
      "Vite & Tailwind CSS",
      "Prisma ORM",
      "REST APIs",
      "HTML5 & CSS3",
    ],
  },
  {
    index: "03",
    category: "Languages & Data",
    items: [
      "Python",
      "SQL",
      "Java",
      "C / C++",
      "PostgreSQL",
      "MongoDB & MySQL",
    ],
  },
  {
    index: "04",
    category: "Cloud & DevOps",
    items: [
      "Docker",
      "Git & GitHub Actions",
      "Linux",
      "CI/CD Pipelines",
      "Firebase",
      "Render & Vercel",
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="section-eyebrow">Capabilities</p>
            <h2 className="section-title">Technical stack</h2>
            <p className="section-subtitle">
              Tools I rely on to build, evaluate, and ship AI-enabled full-stack
              software.
            </p>
          </div>
        </div>

        <div className="skills-grid">
          {SKILL_GROUPS.map((group) => (
            <div className="skill-column" key={group.category}>
              <div className="skill-header">
                <span className="skill-index">{group.index}</span>
                <h3 className="skill-category">{group.category}</h3>
              </div>
              <ul className="skill-list">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
