import React from "react";
import "./Skills.css";

const SKILL_GROUPS = [
  {
    index: "01",
    category: "Languages",
    items: ["JavaScript", "Python", "Java", "C / C++", "SQL"],
  },
  {
    index: "02",
    category: "Web & Backend",
    items: ["React", "Node.js", "Express", "Django", "Prisma", "REST APIs"],
  },
  {
    index: "03",
    category: "Cloud & DevOps",
    items: [
      "Docker",
      "Kubernetes",
      "Git & GitHub Actions",
      "Linux",
      "CI/CD",
      "Render / Vercel",
    ],
  },
  {
    index: "04",
    category: "Data & Databases",
    items: [
      "PostgreSQL",
      "MongoDB",
      "MySQL",
      "Firebase",
      "Scikit-learn",
      "Pandas & NumPy",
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
              Tools and technologies I rely on to design, automate, and ship
              production software.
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
