// src/components/ResumeNew/ResumeNew.js  (replace existing file)
import React from "react";
import "./Skills.css";

export default function Skills() {
  const skills = {
    Languages: ["JavaScript", "Python", "C/C++", "SQL"],
    Frameworks: ["React", "Node.js", "Express", "Django"],
    Tools: ["Git", "Docker", "VS Code", "Linux"],
    Technologies: ["REST APIs", "MongoDB", "Firebase", "DevOps", "Pandas", "NumPy", "Matplotlib", "Seaborn"]
  };

  return (
    <section id="skills" className="skills-section">
      <div className="skills-container">
        <h2 className="skills-title">Skills</h2>
        <p className="skills-subtitle">A quick overview of my technical abilities.</p>

        <div className="skills-grid">
          {Object.entries(skills).map(([category, list]) => (
            <div className="skill-card" key={category}>
              <h3>{category}</h3>
              <ul>
                {list.map((item) => (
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
