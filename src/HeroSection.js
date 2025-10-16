import React from "react";
import "./HeroSection.css";

const HeroSection = () => {
  return (
    <div className="hero-container">
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">
          <span className="hand">✋</span> HELPO
        </div>
        <ul className="nav-links">
          <li>HOME</li>
          <li>PAGES</li>
          <li>CAUSES</li>
          <li>SHOP</li>
          <li>CONTACTS</li>
          <li>ELEMENTS</li>
        </ul>
        <button className="donate-btn">DONATE</button>
      </nav>

      {/* Hero Text */}
      <div className="hero-content">
        <h1>
          We help all people in need <br />
          <span className="highlight">around the world.</span>
        </h1>
        <p>
          Gray eel-catfish longnose whiptail catfish smalleyesquaretail queen
          danio unicorn fish shortnose greeneye fusilier fish silver carp
          nibbler sharksucker tench lockdown catfish.
        </p>
        <button className="discover-btn">DISCOVER</button>
      </div>

      {/* Slider Buttons */}
      <div className="slider-buttons">
        <p>1/3 </p>
        <button className="arrow-btn">&lt;</button>
        <button className="arrow-btn">&gt;</button>
      </div>
    </div>
  );
};

export default HeroSection;
