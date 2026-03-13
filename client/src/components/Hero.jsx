import React from 'react';
import { ArrowRight, Github, Linkedin, Twitter } from 'lucide-react';
import './Hero.css';

const Hero = ({ profile }) => {
  // Reverting to hardcoded content for control
  const name = "Maheshwar";
  const title = "Full Stack MERN Developer";
  const bio = "Passionate developer building modern web applications with MERN stack. I specialize in creating scalable, performance-oriented architectures and premium user experiences.";

  return (
    <section id="home" className="section hero">
      <div className="container hero-container">
        
        <div className="hero-content">
          <p className="hero-subtitle fade-up stagger-1">Hey, I'm</p>
          <h1 className="hero-title fade-up stagger-2">
            {name} <span className="accent-gradient">.</span>
          </h1>
          <h2 className="hero-role fade-up stagger-3">{title}</h2>
          
          <p className="hero-bio fade-up stagger-4">
            {bio.substring(0, 120)}... Building immersive digital experiences with modern web technologies.
          </p>

          <div className="hero-cta fade-up stagger-4" style={{ animationDelay: '0.5s', marginBottom: '2rem' }}>
            <a href="#projects" className="btn btn-primary">
              View Work <ArrowRight size={18} />
            </a>
            <a href="#contact" className="btn btn-outline">
              Contact Me
            </a>
          </div>

          <div className="hero-socials fade-up stagger-4" style={{ animationDelay: '0.6s', display: 'flex', gap: '1.5rem' }}>
            <a href="https://github.com/gitcode57" target="_blank" rel="noreferrer" className="social-icon-link">
              <Github size={24} />
            </a>
            <a href="https://www.linkedin.com/in/maheshwar-gupta-021231386" target="_blank" rel="noreferrer" className="social-icon-link">
              <Linkedin size={24} />
            </a>
          </div>
        </div>

        <div className="hero-visual fade-up stagger-3">
          <div className="visual-circle circle-1"></div>
          <div className="visual-circle circle-2 glass"></div>
          <div className="visual-image">
            <img src="/profile-photo.png" alt="Maheshwar" />
          </div>
        </div>
        
      </div>
      
      <div className="scroll-indicator">
        <div className="mouse">
          <div className="wheel"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
