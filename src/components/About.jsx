import React from 'react';
import Skills from './Skills';

export default function About() {
  return (
    <section id="about" className="section">
      <div className="section-container">
        <div className="section-label reveal-on-scroll">
          <span className="section-number">01</span>
          <span className="section-line" />
          <span className="section-name">About</span>
        </div>

        <div className="grid-cols grid-cols-2">
          <div className="about-left">
            <h2 className="about-title reveal-on-scroll reveal-delay-1">
              About<br />Me
            </h2>
            <div className="about-stats">
              <div className="stat-card reveal-on-scroll reveal-delay-2">
                <span className="stat-num">1.5+</span>
                <span className="stat-label">Years Coding</span>
              </div>
              <div className="stat-card reveal-on-scroll reveal-delay-3">
                <span className="stat-num">10+</span>
                <span className="stat-label">Secure Projects</span>
              </div>
              <div className="stat-card reveal-on-scroll reveal-delay-4">
                <span className="stat-num">KTM</span>
                <span className="stat-label">Kathmandu, Nepal</span>
              </div>
              <div className="stat-card reveal-on-scroll reveal-delay-5">
                <span className="stat-num">bishnuneup4ne</span>
                <span className="stat-label">Security Handle</span>
              </div>
            </div>
          </div>

          <div className="about-right reveal-on-scroll reveal-delay-2">
            <p className="about-bio">
              I am a frontend developer and cybersecurity enthusiast from Kathmandu, Nepal. I am passionate about building modern web applications, learning security concepts, and exploring new technologies.
            </p>
            <p className="about-paragraph">
              Alongside building user interfaces with React, JavaScript, and CSS, I spend time exploring web security. I love bug bounty hunting, learning cybersecurity methodologies, and understanding how web applications break — to build more secure code.
            </p>
            <p className="about-paragraph-muted">
              "My development style follows brutalist simplicity: raw typography, clean borders, high performance, and robust security protocols."
            </p>
          </div>
        </div>

        {/* Technical Stack Dashboard Section */}
        <div className="reveal-on-scroll reveal-delay-3">
          <Skills />
        </div>
      </div>
    </section>
  );
}
