// File: src/components/MainSidebar.jsx

import React from 'react';
import './MainSidebar.css';
import * as Icons from 'lucide-react'; // Example icons - make sure to install lucide-react

const MainSidebar = () => {
  // Simulating the logos in the sidebar
  const navItems = [
    { name: 'Dashboard', icon: <Icons.LayoutGrid size={22} />, active: true },
    { name: 'Portfolio', icon: <Icons.Activity size={22} /> },
    { name: 'Analysis', icon: <Icons.PieChart size={22} /> },
    { name: 'Wallet', icon: <Icons.BriefcaseBusiness size={22} /> },
    { name: 'Chat', icon: <Icons.MessageSquareText size={22} /> },
    { name: 'Profile', icon: <Icons.CircleUserRound size={22} /> },
    { name: 'Origin', icon: 'logo_origin' }, // Special handling for app logos
    { name: 'Honeycomb', icon: 'logo_honeycomb' },
    { name: 'Spotify', icon: 'logo_spotify' },
    { name: 'Netflix', icon: 'logo_netflix' },
    { name: 'Axiom', icon: 'logo_axiom' },
  ];

  return (
    <aside className="main-sidebar">
      <div className="sidebar-logo">
        <Icons.Orbit size={32} />
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item, index) => {
          if (typeof item.icon === 'string') {
            return (
              <div key={index} className="sidebar-app-logo-wrapper">
                <div className={`app-logo ${item.icon}`}></div>
              </div>
            );
          }
          return (
            <div key={index} className={`nav-item ${item.active ? 'active' : ''}`}>
              {item.icon}
            </div>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <Icons.PlusSquare size={22} />
        <Icons.Settings size={22} />
      </div>
    </aside>
  );
};

export default MainSidebar;