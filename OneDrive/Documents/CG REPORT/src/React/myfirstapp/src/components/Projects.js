import React from 'react';

function Projects() {
  const projects = [
    { title: "Portfolio Website", desc: "Built using React and CSS" },
    { title: "Task Tracker", desc: "Simple CRUD app using React" }
  ];

  return (
    <section id="projects" style={{ padding: '2rem' }}>
      <h2>Projects</h2>
      <ul>
        {projects.map((p, i) => (
          <li key={i}>
            <strong>{p.title}</strong>: {p.desc}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Projects;
