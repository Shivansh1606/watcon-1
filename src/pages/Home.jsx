import React from 'react';
import Hero from '../components/Hero';
import Products from '../components/Products';
import About from '../components/About';

const Home = () => {
  return (
    <div className="home">
      <Hero />
      <Products />
      <About />
    </div>
  );
};

export default Home;
