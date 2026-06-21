import React, { useState } from 'react';
import { trackOutboundLink } from '../utils/analytics';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setFormSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: 'form_submission', form_id: 'quick_contact' });
    setTimeout(() => setFormSubmitted(false), 4000);
  };

  const handleSocialClick = (url, name) => {
    trackOutboundLink(url, name);
  };

  return (
    <section id="contact" className="section">
      <div className="section-container">
        <div className="section-label reveal-on-scroll">
          <span className="section-number">03</span>
          <span className="section-line" />
          <span className="section-name">Contact</span>
        </div>

        <div className="contact-grid">
          <div className="contact-left reveal-on-scroll reveal-delay-1">
            <h2 className="contact-message">
              Let's work<br />together.
            </h2>
            <p className="contact-subtitle">
              Have a web project, a security audit request, or just want to chat? Drop a message below.
            </p>

            {formSubmitted ? (
              <div style={{ color: 'var(--accent)', marginTop: '2rem', fontFamily: 'var(--font-display)', fontSize: '1rem' }}>
                ✓ Message recorded. I'll get back to you soon.
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group" style={{ flexDirection: 'column-reverse' }}>
                  <input type="text" id="name" name="name" className="form-input"
                    value={formData.name} onChange={handleInputChange} required autoComplete="off" />
                  <span className="form-focus-line" />
                  <label className="form-label" htmlFor="name">YOUR NAME</label>
                </div>
                <div className="form-group" style={{ flexDirection: 'column-reverse' }}>
                  <input type="email" id="email" name="email" className="form-input"
                    value={formData.email} onChange={handleInputChange} required autoComplete="off" />
                  <span className="form-focus-line" />
                  <label className="form-label" htmlFor="email">EMAIL ADDRESS</label>
                </div>
                <div className="form-group" style={{ flexDirection: 'column-reverse' }}>
                  <input type="text" id="message" name="message" className="form-input"
                    value={formData.message} onChange={handleInputChange} required autoComplete="off" />
                  <span className="form-focus-line" />
                  <label className="form-label" htmlFor="message">MESSAGE</label>
                </div>
                <button type="submit" className="form-button">SEND MESSAGE</button>
              </form>
            )}
          </div>

          <div className="contact-right reveal-on-scroll reveal-delay-2">
            <div className="contact-info">
              <span className="info-label">EMAIL</span>
              <a href="mailto:contact@bishnuneupane13.com.np" className="info-link"
                onClick={() => handleSocialClick('mailto:contact@bishnuneupane13.com.np', 'Email')}>
                contact@bishnuneupane13.com.np
              </a>
            </div>
            <div className="contact-info">
              <span className="info-label">PHONE</span>
              <a href="tel:+9779749797697" className="info-link"
                onClick={() => handleSocialClick('tel:+9779749797697', 'Phone')}>
                +977 9749797697
              </a>
            </div>
            <div className="contact-info">
              <span className="info-label">GITHUB</span>
              <a href="https://github.com/bishnuneup4ne" target="_blank" rel="noopener noreferrer" className="info-link"
                onClick={() => handleSocialClick('https://github.com/bishnuneup4ne', 'GitHub')}>
                github.com/bishnuneup4ne
              </a>
            </div>
            <div className="contact-info">
              <span className="info-label">BLOG</span>
              <a href="https://blogs.bishnuneupane13.com.np" target="_blank" rel="noopener noreferrer" className="info-link"
                onClick={() => handleSocialClick('https://blogs.bishnuneupane13.com.np', 'Blogs')}>
                blogs.bishnuneupane13.com.np
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );

}

