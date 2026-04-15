import React from 'react';
import heroImg from '../IMAGES/hero.png';

const Hero = () => {
  return (
    <div className="container">
      <div className="main-box">
        <div className="box-left">
          <h1>Track your Expenses & Save Money</h1>
          <p>Helps you to organize your income and expenses</p>
          <div className="btns">
            <button>Try free demo</button>
            <a href="/">--Web, IOS and Android</a>
          </div>
        </div>
        <img src={heroImg} alt="hero" />
      </div>
    </div>
  );
};

export default Hero;