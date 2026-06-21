import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const roles = [
  "Frontend Web Developer",
  "Python Developer",
  "Cybersecurity Learner"
];

export default function Hero() {
  const [text, setText] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [delta, setDelta] = useState(120);
  const [views, setViews] = useState('...');

  useEffect(() => {
    const handleTyping = () => {
      const i = roleIndex % roles.length;
      const fullText = roles[i];
      if (isDeleting) {
        setText(fullText.substring(0, text.length - 1));
        setDelta(60);
      } else {
        setText(fullText.substring(0, text.length + 1));
        setDelta(120);
      }
      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setRoleIndex(roleIndex + 1);
        setDelta(500);
      }
    };
    const timer = setTimeout(handleTyping, delta);
    return () => clearTimeout(timer);
  }, [text, isDeleting, roleIndex, delta]);

  useEffect(() => {
    fetch('https://abacus.jasoncameron.dev/hit/ynubsec/portfolio')
      .then(res => res.json())
      .then(data => { if (data && data.value) setViews(data.value); })
      .catch(() => setViews('1024'));
  }, []);

  return (
    <section id="hero" className="section" style={{ alignItems: 'center' }}>
      <div className="hero-content">
        <span className="hero-pretitle">PORTFOLIO — 2025</span>
        <h1 className="hero-title">
          Bishnu<br />Neupane
        </h1>
        <div className="hero-typewriter">
          <span>{text}</span>
          <span className="typewriter-cursor" />
        </div>
        <p className="hero-subtitle">
          Building clean, secure, and high-performance digital experiences. 
          Passionate about frontend architecture and vulnerability research.
        </p>
        <div className="hero-actions">
          <Link to="/projects" className="cta-button">
            View Projects <ArrowRight size={14} />
          </Link>
          <div className="hero-views">
            VIEWS: <span>{views}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
