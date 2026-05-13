import React, { useState } from 'react';
import { Mail, MessageSquare, Send, MapPin, Phone } from 'lucide-react';
import './Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setIsSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1000);
  };

  return (
    <div className="contact-container">
      <div className="contact-header">
        <h1 className="gradient-text">Get in Touch</h1>
        <p className="contact-subtitle">Have a question, feedback, or just want to say hi? We'd love to hear from you.</p>
      </div>

      <div className="contact-content">
        <div className="contact-info glass-panel">
          <h2>Contact Information</h2>
          <p>Fill up the form and our team will get back to you within 24 hours.</p>
          
          <div className="info-items">
            <div className="info-item">
              <Phone className="info-icon" size={20} />
              <span>+60 12-345 6789</span>
            </div>
            <div className="info-item">
              <Mail className="info-icon" size={20} />
              <span>hello@ajiqhords.com</span>
            </div>
            <div className="info-item">
              <MapPin className="info-icon" size={20} />
              <span>Kuala Lumpur, Malaysia</span>
            </div>
          </div>
          
          <div className="contact-decorative-circle"></div>
        </div>

        <div className="contact-form-wrapper glass-panel">
          {isSubmitted ? (
            <div className="success-message">
              <div className="success-icon-wrapper">
                <Send size={40} color="white" />
              </div>
              <h2>Message Sent!</h2>
              <p>Thank you for reaching out. We will get back to you shortly.</p>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Your Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    value={formData.name} 
                    onChange={handleChange} 
                    required 
                    placeholder="John Doe"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    value={formData.email} 
                    onChange={handleChange} 
                    required 
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              
              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input 
                  type="text" 
                  id="subject" 
                  name="subject" 
                  value={formData.subject} 
                  onChange={handleChange} 
                  required 
                  placeholder="How can we help?"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea 
                  id="message" 
                  name="message" 
                  value={formData.message} 
                  onChange={handleChange} 
                  required 
                  placeholder="Write your message here..."
                  rows="5"
                ></textarea>
              </div>

              <button type="submit" className="submit-btn" disabled={!formData.name || !formData.email || !formData.message}>
                <MessageSquare size={18} />
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
