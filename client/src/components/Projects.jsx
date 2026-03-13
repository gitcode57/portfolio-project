import React from 'react';
import { ExternalLink, Github } from 'lucide-react';
import './Projects.css';

const Projects = () => {
  const projectsData = [
    {
      _id: "1",
      title: "Portfolio Website",
      description: "A modern, responsive MERN stack portfolio showcasing technical skills and projects with premium glassmorphism.",
      imageUrl: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&q=80",
      technologies: ["React", "CSS", "Node.js", "Express", "MongoDB"],
      githubLink: "https://github.com",
      liveDemoLink: "https://example.com"
    },
    {
      _id: "2",
      title: "Digital Time Capsule",
      description: "A full-stack application to preserve digital memories, messages, and media for the future with secure authentication and time-locked access.",
      imageUrl: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&q=80",
      technologies: ["MERN", "Redux", "TailwindCSS", "JWT"],
      githubLink: "https://github.com",
      liveDemoLink: "https://example.com"
    }
  ];

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <h2 className="section-title fade-up">Featured Projects.</h2>
        
        <div className="projects-grid">
          {projectsData.map((project, index) => (
            <div key={project._id} className="project-card glass-card fade-up" style={{ animationDelay: `${0.1 * index}s` }}>
              <div className="project-image">
                <img src={project.imageUrl} alt={project.title} />
                <div className="project-links-overlay">
                  {project.githubLink && (
                    <a href={project.githubLink} target="_blank" rel="noreferrer" className="overlay-link">
                      <Github size={20} />
                    </a>
                  )}
                  {project.liveDemoLink && (
                    <a href={project.liveDemoLink} target="_blank" rel="noreferrer" className="overlay-link">
                      <ExternalLink size={20} />
                    </a>
                  )}
                </div>
              </div>
              
              <div className="project-info">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tech">
                  {project.technologies.map((t, i) => (
                    <span key={i} className="tech-badge">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
