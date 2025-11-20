import React from "react";
import "./Projects.css";
import project1Logo from "../../Assets/Project1.png";
import project2Logo from "../../Assets/Project2.png";

function Projects() {
  return (
    <section id="projects" className="projects-section">
      <h2 className="section-heading">Things I've Built</h2>
      <div className="projects-grid">
        {/* Project 1 */}
        <a href="https://github.com/deependraxx/DristiTracking" target="_blank" rel="noopener noreferrer">
<div className="project-card">
          <div className="project-image">
            <img src={project1Logo} alt="DristiTracking" />
          </div>
          <div className="project-content">
            <h3 className="project-title">DristiTracking</h3>
            <p className="project-description">
              DristiTrack is an eye-tracking system for hands-free mouse control using Python, OpenCV, and MediaPipe.
            </p>
            <ul className="project-tech-list">
              <li>Python</li>
              <li>OpenCV</li>
              <li>MediaPipe</li>
            </ul>
          </div>
        </div>
        </a>
        {/* Project 2 */}
        <a href="https://github.com/deependraxx/Customer-Segmentation" target="_blank" rel="noopener noreferrer">
        <div className="project-card">
          <div className="project-image">
            <img src={project2Logo} alt="Customer Segmentation" />
          </div>
          <div className="project-content">
            <h3 className="project-title">Customer Segmentation</h3>
            <p className="project-description">
              Customer segmentation using Logistic regression on the Mall_Customers.csv dataset with visualizations and analysis.
            </p>
            <ul className="project-tech-list">
              <li>Python</li>
              <li>Scikit-learn</li>
              <li>Pandas</li>
            </ul>
          </div>
        </div>
        </a>
      </div>
    </section>
  );
}

export default Projects;