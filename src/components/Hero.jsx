import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Hero.css';

const Hero = () => {
  // Inline style se background image add karo
  const heroStyle = {
    backgroundImage: `url(${process.env.PUBLIC_URL}/images/hero/hero-bg.jpg.jpg)`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat'
  };

  return (
    <section className="hero" style={heroStyle}>
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1>Engineering the Future of Aquatic Infrastructure</h1>
        <p>
          From Olympic-sized pools to wellness retreats, Noble Nautica delivers 
          precision-engineered systems and exclusive products, defined by a legacy 
          of craftsmanship and trusted by professionals across the globe
        </p>
        <Link to="/products" className="hero-btn">Explore Our Product</Link>
      </div>

      <div className="hero-categories">
        <div className="category-item">
          <div className="category-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2L2 7l10 5 10-5-10-5z"/>
              <path d="M2 17l10 5 10-5M2 12l10 5 10-5"/>
            </svg>
          </div>
          <h3>Filtration</h3>
        </div>

        <div className="category-item">
          <div className="category-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="3"/>
              <path d="M12 1v6m0 6v6M5.64 5.64l4.24 4.24m4.24 4.24l4.24 4.24M1 12h6m6 0h6M5.64 18.36l4.24-4.24m4.24-4.24l4.24-4.24"/>
            </svg>
          </div>
          <h3>Pumps</h3>
        </div>

        <div className="category-item">
          <div className="category-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2"/>
            </svg>
          </div>
          <h3>Air Blowers</h3>
        </div>

        <div className="category-item">
          <div className="category-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="18" height="18" rx="2"/>
              <path d="M3 9h18M9 21V9"/>
            </svg>
          </div>
          <h3>Pool Cleaning Equipment</h3>
        </div>

        <div className="category-item">
          <div className="category-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="2" y="7" width="20" height="14" rx="2"/>
              <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
            </svg>
          </div>
          <h3>Robotic Pool Cleaners</h3>
        </div>
      </div>
    </section>
  );
};

export default Hero;
