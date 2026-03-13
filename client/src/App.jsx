import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import axios from 'axios';

function App() {
  const [profile, setProfile] = useState(null);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const profileRes = await axios.get('/api/portfolio/profile');
        const projectsRes = await axios.get('/api/portfolio/projects');
        setProfile(profileRes.data);
        setProjects(projectsRes.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="section" style={{ alignItems: 'center', minHeight: '100vh' }}>
        <div className="loader fade-up" style={{ fontSize: '1.5rem', fontFamily: 'var(--font-heading)' }}>
          <span style={{ color: 'var(--accent-primary)' }}>Loading</span> Portfolio...
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="bg-glow"></div>
      <div className="bg-glow-right"></div>
      
      <Navbar profile={profile} />
      <Hero profile={profile} />
      <About profile={profile} />
      <Skills profile={profile} />
      <Projects projects={projects} />
      <Education profile={profile} />
      <Contact profile={profile} />
      <Footer profile={profile} />
    </>
  );
}

export default App;
