// File: src/components/TopNavbar.jsx

import React from 'react';
import './TopNavbar.css';
import * as Icons from 'lucide-react';

const TopNavbar = () => {
  return (
    <header className="top-navbar">
      <div className="navbar-date-weather">
        <Icons.CloudSun size={18} className="icon-weather" />
        <span className="date-text">Friday, 4 Nov 2022</span>
      </div>

      <div className="navbar-search-wrapper">
        <div className="navbar-search">
          <Icons.Search size={18} className="search-icon" />
          <input type="text" placeholder="Search..." />
        </div>
      </div>

      <div className="navbar-controls">
        <Icons.CircleUserRound size={18} className="icon-role" />
        <Icons.Mic size={18} />
        <Icons.Bell size={18} className="icon-notification" />
        
        <div className="navbar-user-profile">
          <div className="profile-img-placeholder" />
          <div className="user-details">
            <div className="user-name">Dennis Steven Denji</div>
            <div className="user-email">dennisdenji@gmail.com</div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopNavbar;