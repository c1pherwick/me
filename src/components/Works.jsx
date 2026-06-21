import React, { useState, useRef, useEffect } from 'react';
import { trackProjectClick } from '../utils/analytics';

const projects = [
  {
    id: 1,
    name: 'First Website',
    discipline: 'Website',
    year: '2022',
    image: '/assets/krypton_os.png',
    link: 'https://bishnuneupane0.kesug.com'
  }
];

export default function Works() {
  const [hoveredProject, setHoveredProject] = useState(null);
  const previewRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!previewRef.current || !hoveredProject) return;
      previewRef.current.style.left = `${e.clientX + 25}px`;
      previewRef.current.style.top = `${e.clientY + 25}px`;
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [hoveredProject]);

  const handleMouseEnter = (project) => {
    setHoveredProject(project);
    document.body.classList.add('cursor-hover');
    const outline = document.querySelector('.cursor-outline');
    if (outline) outline.innerText = 'VIEW';
  };

  const handleMouseLeave = () => {
    setHoveredProject(null);
    document.body.classList.remove('cursor-hover');
    const outline = document.querySelector('.cursor-outline');
    if (outline) outline.innerText = '';
  };

  const handleProjectClick = (project) => {
    trackProjectClick(project.name, project.discipline);
  };

  return (
    <section id="works" className="section">
      <div className="section-container">
        <div className="section-label reveal-on-scroll">
          <span className="section-number">02</span>
          <span className="section-line" />
          <span className="section-name">Selected Works</span>
        </div>

        <div className="works-container reveal-on-scroll reveal-delay-1">
          <div className="works-header">
            <div>PROJECT</div>
            <div>DISCIPLINE</div>
            <div style={{ textAlign: 'right' }}>YEAR</div>
          </div>

          <div className="works-list">
            {projects.map((project) => (
              <a
                key={project.id}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="work-item"
                onMouseEnter={() => handleMouseEnter(project)}
                onMouseLeave={handleMouseLeave}
                onClick={() => handleProjectClick(project)}
              >
                <div className="work-name">{project.name}</div>
                <div className="work-discipline">{project.discipline}</div>
                <div className="work-year" style={{ textAlign: 'right' }}>{project.year}</div>
              </a>
            ))}
          </div>
        </div>
      </div>

      <div
        ref={previewRef}
        className={`floating-preview ${hoveredProject ? 'visible' : ''}`}
      >
        {hoveredProject && (
          <img
            src={hoveredProject.image}
            alt={hoveredProject.name}
            onError={(e) => { e.target.style.display = 'none'; }}
          />
        )}
      </div>
    </section>
  );

}

