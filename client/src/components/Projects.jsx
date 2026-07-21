import { useEffect, useState } from 'react';
import useScrollReveal from '../hooks/useScrollReveal';
 
export default function Projects() {
  const [ref, isVisible] = useScrollReveal();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
 
  useEffect(() => {
    fetch('http://localhost:5000/projects')
      .then((res) => res.json())
      .then((data) => {
        setProjects(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to fetch projects:', err);
        setLoading(false);
      });
  }, []);
 
  return (
    <section id="projects" className="section">
      <div ref={ref} className={`section-content ${isVisible ? 'reveal' : ''}`}>
        <h2 className="section-title">Projects</h2>
 
        {loading && <p className="projects-status">Loading projects...</p>}
 
        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.id} className="glass-card project-card">
              <div className="project-image-placeholder">{project.title[0]}</div>
              <h3>{project.title}</h3>
              {project.course && <p className="project-course">{project.course}</p>}
              <p className="project-desc">{project.description}</p>
              <div className="project-tech">
                {project.technologies.map((tech) => (
                  <span key={tech} className="badge badge-small">{tech}</span>
                ))}
              </div>
              <div className="project-buttons">
                <a href={project.github} target="_blank" rel="noreferrer" className="btn btn-small">
                  GitHub
                </a>
                {project.demo && (
                  <a href={project.demo} target="_blank" rel="noreferrer" className="btn btn-small btn-outline">
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
