import React from "react";
import "./About.css";

function About() {
  return (
    <section id="about" className="about-section">
      <h2 className="section-heading">About Me</h2>
      <div className="about-content">
        <div className="about-text">
          <p>
            Hello, my name is Deependra. I am an engineer passionate about DevOps, automation, and cloud-native technologies. I enjoy working across the entire software lifecycle—building reliable CI/CD pipelines, managing environments, and optimizing deployment processes. With hands-on experience in Linux, Git, Docker, Kubernetes, and scripting, I focus on creating systems that are scalable, secure, and efficient. I love solving real-world engineering challenges and making development workflows smoother and more predictable.
          </p>
          <p>
            I’m continuously exploring modern DevOps practices, from container orchestration to cloud infrastructure and monitoring solutions. My goal is to bridge the gap between development and operations by implementing automation, improving performance, and driving reliability. I believe in clean engineering, continuous learning, and creating solutions that help teams deliver high-quality software faster and with confidence.
          </p>
        </div>
        <div className="about-image">
          <img src="https://via.placeholder.com/300" alt="Your Name" />
        </div>
      </div>
    </section>
  );
}

export default About;