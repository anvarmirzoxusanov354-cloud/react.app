import React from 'react';
import Logo from '../ICONS/Logo.svg';

const Navbar = () => {
  return (
    <header>
      <div className="container">
        <nav>
          <a href="/"><img src={Logo} alt="Logo" /></a>
          <ul>
            <li><a href="/">Features</a></li>
            <li><a href="/">About</a></li>
            <li><a href="/">Pricing</a></li>
            <li><a href="/">Feedback</a></li>
          </ul>
          <button>Request a demo</button>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;