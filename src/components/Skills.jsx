import React from 'react';

const skills = [
  {
    id: 1,
    name: 'HTML',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
    desc: 'Semantic structure for accessible, SEO-friendly, clean and standardized markup.'
  },
  {
    id: 2,
    name: 'CSS',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
    desc: 'Responsive modern layouts, flexbox, grid, variable systems, and smooth transitions.'
  },
  {
    id: 3,
    name: 'JavaScript',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
    desc: 'Asynchronous event architectures, DOM scripting, ES6+, and modular development.'
  },
  {
    id: 4,
    name: 'React',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
    desc: 'Component-driven workflows, state hooks, high-performance virtual rendering, and SPAs.'
  },
  {
    id: 5,
    name: 'Python',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
    desc: 'Backend scripting, algorithmic problem solving, security research, and automation.'
  },
  {
    id: 6,
    name: 'Git & GitHub',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
    desc: 'Version controls, collaborative branching, codebase auditing, and secure deployments.'
  }
];

export default function Skills() {
  return (
    <div className="skills-container">
      <h3 className="skills-title">TECHNICAL ARSENAL</h3>
      <p className="skills-subtitle">
        A curated selection of technologies and libraries I work with daily to engineer secure, high-performance digital systems.
      </p>
      
      <div className="skills-grid">
        {skills.map((skill) => (
          <div key={skill.id} className="skill-card">
            <div className="skill-header">
              <img src={skill.icon} alt={skill.name} className="skill-icon" />
              <h4 className="skill-name">{skill.name}</h4>
            </div>
            <p className="skill-desc">{skill.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
