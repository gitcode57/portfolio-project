import React, { useState } from 'react';
import { Mail, MapPin, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import axios from 'axios';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ loading: false, success: false, error: null });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: false, error: null });

    try {
      await axios.post('http://localhost:5001/api/portfolio/contact', formData);
      setStatus({ loading: false, success: true, error: null });
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus(s => ({ ...s, success: false })), 5000);
    } catch (err) {
      console.error(err);
      setStatus({ 
        loading: false, 
        success: false, 
        error: "Failed to send message. Please try again later." 
      });
    }
  };

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <h2 className="section-title fade-up">Get In Touch.</h2>

        <div className="contact-grid">
          <div className="contact-info fade-up">
            <h3 className="contact-subtitle">Let's talk about everything!</h3>
            <p className="contact-text">
              Feel free to reach out for collaborations or just a friendly hello. 
            </p>

            <div className="contact-methods">
              <div className="contact-method">
                <div className="method-icon glass">
                  <Mail size={24} color="var(--accent-primary)" />
                </div>
                <div>
                  <h4>Email</h4>
                  <p>maheshwar9167@gmail.com</p>
                </div>
              </div>
              <div className="contact-method">
                <div className="method-icon glass">
                  <MapPin size={24} color="var(--accent-primary)" />
                </div>
                <div>
                  <h4>Location</h4>
                  <p>Greater Noida, India</p>
                </div>
              </div>
            </div>
          </div>

          <form className="contact-form glass-card fade-up stagger-1" onSubmit={handleSubmit}>
            <div className="form-group">
              <input 
                type="text" 
                name="name" 
                placeholder="Your Name" 
                required 
                className="form-control"
                value={formData.name}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <input 
                type="email" 
                name="email" 
                placeholder="Your Email" 
                required 
                className="form-control"
                value={formData.email}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <textarea 
                name="message" 
                placeholder="How can I help you?" 
                rows="5" 
                required 
                className="form-control"
                value={formData.message}
                onChange={handleChange}
              ></textarea>
            </div>
            
            <button 
              type="submit" 
              className={`btn btn-primary submit-btn ${status.loading ? 'loading' : ''}`}
              disabled={status.loading}
            >
              {status.loading ? 'Sending...' : 'Send Message'} <Send size={18} />
            </button>

            {status.success && (
              <div className="form-status success">
                <CheckCircle2 size={18} /> Message sent successfully!
              </div>
            )}
            
            {status.error && (
              <div className="form-status error">
                <AlertCircle size={18} /> {status.error}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
