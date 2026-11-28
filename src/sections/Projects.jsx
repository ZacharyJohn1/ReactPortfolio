export default function Projects({ projects }) {
  return (
    <section className="section wrap" id="projects">
      <h2>Projects</h2>
      <ul className="projects">
        {projects.map((project) => (
          <li
            key={project.name}
            className={project.placeholder ? 'project is-placeholder' : 'project'}
          >
            <div>
              <h3>{project.name}</h3>
              {project.context && <p className="project__context">{project.context}</p>}
            </div>
            <div>
              <p className="project__summary">{project.summary}</p>
              {project.stack?.length > 0 && (
                <p className="project__stack">Built with {project.stack.join(', ')}</p>
              )}
            </div>
            {project.links?.length > 0 && (
              <ul className="project__links">
                {project.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} target="_blank" rel="noreferrer">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
