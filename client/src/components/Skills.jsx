import React from 'react';
import { Layout, Server, Code2, Wrench } from 'lucide-react';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend Development",
      icon: <Layout className="skill-icon" size={24} />,
      skills: ["HTML", "CSS", "JS", "React", "Redux", "TailwindCSS", "Bootstrap"]
    },
    {
      title: "Backend Development",
      icon: <Server className="skill-icon" size={24} />,
      skills: ["Node.js", "Express.js", "MongoDB"]
    },
    {
      title: "Languages",
      icon: <Code2 className="skill-icon" size={24} />,
      skills: ["C", "Java", "JavaScript"]
    },
    {
      title: "Tools & DevOps",
      icon: <Wrench className="skill-icon" size={24} />,
      skills: ["Git", "GitHub", "VS Code", "Vercel", "Netlify"]
    }
  ];

  return (
    <section id="skills" className="section skills">
      <div className="container">
        <h2 className="section-title fade-up">Technical Expertise.</h2>
        
        <div className="skills-category-grid">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-category-card glass-card fade-up" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="card-header">
                {category.icon}
                <h3 className="category-title">{category.title}</h3>
              </div>
              <div className="skill-tags">
                {category.skills.map((skill, sIndex) => (
                  <span key={sIndex} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
