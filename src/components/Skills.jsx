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
    <section id="skills" className="section" style={{ flexDirection: 'column' }}>
      <h2 style={{ fontSize: '1rem', color: 'var(--text-muted)', letterSpacing: '0.2em', marginBottom: '1rem' }}>
        TECHNICAL SKILLS
      </h2>
      <p style={{ maxWidth: '600px', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
        A collection of technologies, libraries, and tools I work with daily to engineer secure, high-performance web systems.
      </p>
      
      <div className="skills-grid">
        {skills.map((skill) => (
          <div key={skill.id} className="skill-card">
            <img src={skill.icon} alt={skill.name} className="skill-icon" />
            <h3 className="skill-name">{skill.name}</h3>
            <p className="skill-desc">{skill.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
