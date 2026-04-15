
import React from 'react';
import './App.css';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Brands from './components/Brands';
import Features from './components/Features';
import Pricing from './components/Pricing';
import Reviews from './components/Reviews';

function App() {
  return (
    <div className="container">
      <Navbar />
      <Hero />
      <Brands />
      <Features />
      <Pricing />
      <Reviews />
    </div>
  );
}

export default App;