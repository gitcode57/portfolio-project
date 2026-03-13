import React from 'react';
import './About.css';

const About = () => {
  const bio = "Passionate developer building modern web applications with MERN stack. I specialize in creating scalable, performance-oriented architectures and premium user experiences.";

  return (
    <section id="about" className="section about">
      <div className="container">
        <div className="about-grid">
          
          <div className="about-content">
            <h2 className="section-title fade-up">About Me.</h2>
            <div className="about-text glass-card fade-up stagger-1">
              <p>{bio}</p>
              <br />
              <p>
                I am deeply focused on bridging the gap between design and engineering. 
                Creating performant backends connected with stunning, intuitive interfaces is my passion. 
                Whether it's scalable databases like <span className="accent-gradient" style={{ fontWeight: '600' }}>MongoDB Atlas</span> or pixel-perfect responsive layouts, I enjoy every layer of the stack.
              </p>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default About;
