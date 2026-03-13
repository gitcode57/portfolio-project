import React from 'react';
import './Footer.css';

const Footer = ({ profile }) => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        
        <div className="footer-content">
          <div className="footer-logo">
            Maheshwar
          </div>
          <p className="footer-text">
            Designing and coding beautiful things, and I love what I do.
          </p>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Maheshwar. All rights reserved.</p>
        </div>
        
      </div>
    </footer>
  );
};

export default Footer;
