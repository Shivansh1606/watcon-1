import React from 'react';
import Contact from '../components/Contact';

const ContactPage = () => {
  return (
    <div className="contact-page">
      <div className="contact-page-hero">
        <h1>Get In Touch</h1>
        <p>Ready to transform your aquatic space? Let's discuss your project and find the perfect solutions.</p>
      </div>
      <Contact />
    </div>
  );
};

export default ContactPage;
