import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  const [views, setViews] = useState('...');

  useEffect(() => {
    fetch('https://abacus.jasoncameron.dev/hit/bishnuneup4ne/portfolio')
      .then(res => res.json())
      .then(data => { if (data && data.value) setViews(data.value); })
      .catch(() => setViews('1024'));
  }, []);

  return (
    <section id="hero" className="section">
      <div className="section-container">
        <div className="hero-content">
          <span className="hero-pretitle reveal-on-scroll reveal-delay-1">
            PORTFOLIO — 2025
          </span>
          <h1 className="hero-title reveal-on-scroll reveal-delay-2">
            Bishnu<br />Neupane
          </h1>
          <div className="hero-typewriter reveal-on-scroll reveal-delay-3">
            Frontend Web Developer &amp; Cybersecurity Learner.<br />
            Engineering clean, high-performance visual interfaces.
          </div>
          <p className="hero-subtitle reveal-on-scroll reveal-delay-4">
            Building clean, secure, and high-performance digital experiences.
            Passionate about frontend architecture and vulnerability research.
          </p>
          <div className="hero-actions reveal-on-scroll reveal-delay-5">
            <Link to="/projects" className="cta-button">
              View Projects <ArrowRight size={14} />
            </Link>
            <div className="hero-views">
              VIEWS: <span>{views}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );

}
