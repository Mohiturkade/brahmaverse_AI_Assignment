
import React from "react";
import "../styles/Header.css";

function Header() {
  return (
    <header className="home-header">
      <div className="location-info">
        <span className="location-icon">📍</span>

        <div>
          <p className="location-label">Your Location</p>
          <h3>Pune, Maharashtra</h3>
        </div>
      </div>

      <div className="profile-icon">
        👤
      </div>
    </header>
  );
}

export default Header;
