import React from 'react';
import '../styles/About.css';

const AboutPage = () => {
  return (
    <div className="about-page">
      <div className="about-hero">
        <h1>About Us</h1>
      </div>

      <div className="about-container">
        <section className="brand-story">
          <h2>Brand Story</h2>
          <p>
            Noble Nautica delivers premium aquatic and wellness infrastructure for the world's 
            most ambitious projects. With a portfolio of over 5,600 solutions from AI-enabled 
            systems to seamless glass-edge pools we empower contractors, architects and developers 
            with precision-engineered, visually striking and future-ready equipment. Trusted across 
            Europe, the USA and growing markets such as the Indian subcontinent, China and Southeast 
            Asia, we bring proven expertise and a commitment to simplifying complexity, ensuring 
            every project performs beautifully for years to come.
          </p>
        </section>

        <section className="vision-section">
          <div className="vision-content">
            <h2>Vision</h2>
            <p>
              To set the global standard in aquatic pool infrastructure—where design meets technology, 
              and every solution is as functional as it is visually transparent. Our digital catalogue 
              brings this vision to life: design-driven layouts, technically advanced details and 
              crystal-clear product presentation. From precision specifications to stunning visuals, 
              it's everything you need to build with confidence, all in one place.
            </p>
          </div>
          <div className="vision-image">
            <img src="/images/about/catalogue.jpg.png" alt="Our Catalogue" />
          </div>
        </section>

        <section className="values-section">
          <h2>Values</h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  <path d="M9 12l2 2 4-4"/>
                </svg>
              </div>
              <h3>Quality</h3>
            </div>

            <div className="value-card">
              <div className="value-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="18" height="18" rx="2"/>
                  <path d="M9 3v18M15 3v18"/>
                </svg>
              </div>
              <h3>Innovation</h3>
            </div>

            <div className="value-card">
              <div className="value-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              </div>
              <h3>Reliability</h3>
            </div>

            <div className="value-card">
              <div className="value-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="8" r="7"/>
                  <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>
                </svg>
              </div>
              <h3>Partnership</h3>
            </div>
          </div>
        </section>

        <section className="excellence-section">
          <div className="excellence-image">
            <img src="/images/about/pool-house.jpg.webp" alt="Excellence" />
          </div>
          <div className="excellence-content">
            <div className="excellence-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
            </div>
            <h3>Excellence in Innovation</h3>
          </div>
        </section>

        <section className="catalogue-download">
          <h2>Explore Our Catalogue</h2>
          <p>Discover a wide range of products and solutions tailored for your pool requirements.</p>
          <button className="download-btn">Download Now</button>
        </section>
      </div>
    </div>
  );
};

export default AboutPage;
