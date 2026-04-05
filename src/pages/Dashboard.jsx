// File: src/pages/Dashboard.jsx

import React from 'react';
import './Dashboard.css';
import MainSidebar from '../components/MainSidebar';
import TopNavbar from '../components/TopNavbar';
import OverallPortfolio from '../components/OverallPortfolio';
import PortfolioGraph from '../components/PortfolioGraph'; // Maps to your Charts.jsx
import StockSnapshot from '../components/StockSnapshot';

const Dashboard = () => {
  return (
    <div className="dashboard-root">
      {/* Background Gradient Effect */}
      <div className="background-glow" />

      {/* Main Container */}
      <div className="main-container">
        {/* Left Side Navigation (using MainSidebar component) */}
        <MainSidebar />

        {/* Content Area */}
        <div className="content-area">
          {/* Top Navigation Bar */}
          <TopNavbar />

          {/* Core Dashboard Grid */}
          <div className="dashboard-grid">
            {/* Left Column (Stats & Graph) */}
            <div className="grid-main-col">
              {/* Overall Portfolio Component */}
              <OverallPortfolio />

              {/* Portfolio Graph Component */}
              <PortfolioGraph />
            </div>

            {/* Right Column (Single Stock Insight) */}
            <div className="grid-side-col">
              <StockSnapshot />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;