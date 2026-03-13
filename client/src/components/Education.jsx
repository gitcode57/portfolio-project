import React from 'react';
import { GraduationCap, Calendar, School, MapPin } from 'lucide-react';
import './Education.css';

const Education = () => {
  const educationData = [
    {
      degree: "Bachelor of Technology (B.Tech)",
      school: "Greater Noida Institute of Technology",
      location: "Noida",
      year: "2022 - 2026",
      icon: <GraduationCap size={28} />
    },
    {
      degree: "Intermediate (12th)",
      school: "S.S.N.M.Vidyalya",
      location: "Deoria",
      year: "Passed",
      icon: <School size={28} />
    },
    {
      degree: "High School (10th)",
      school: "P.D Academy",
      location: "Deoria",
      year: "Passed",
      icon: <School size={28} />
    }
  ];

  return (
    <section id="education" className="section education">
      <div className="container">
        <h2 className="section-title fade-up">Education.</h2>
        
        <div className="education-list">
          {educationData.map((edu, index) => (
            <div key={index} className="education-item glass-card fade-up" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="edu-card-content">
                <div className="edu-icon-container">
                  {edu.icon}
                </div>
                
                <div className="edu-main-info">
                  <div className="edu-header">
                    <h3 className="edu-degree">{edu.degree}</h3>
                    <span className="edu-year">
                      <Calendar size={14} /> {edu.year}
                    </span>
                  </div>
                  
                  <h4 className="edu-school">
                    {edu.school}
                  </h4>
                  
                  <span className="edu-location">
                    <MapPin size={14} style={{ marginRight: '4px' }} /> {edu.location}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
