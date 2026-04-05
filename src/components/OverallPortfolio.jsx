// File: src/components/OverallPortfolio.jsx

import React from 'react';
import './OverallPortfolio.css';
import * as Icons from 'lucide-react';

const PortfolioStat = ({ label, value, percentage, positive }) => (
  <div className="portfolio-stat">
    <div className="stat-label">
      {label}
      <span className={`stat-change ${positive ? 'pos' : 'neg'}`}>
        <Icons.MoveUp size={10} className="icon-arrow" />
        {percentage}
      </span>
    </div>
    <div className="stat-value">{value}</div>
  </div>
);

const OverallPortfolio = () => {
  const stats = [
    { label: 'My Balance', value: '$ 42,069.00', percentage: '+24%', positive: true },
    { label: 'Investment', value: '$ 20,619.00', percentage: '+28%', positive: true },
    { label: 'Total Gain', value: '$ 8,664.00', percentage: '+22%', positive: true },
    { label: 'Total Loss', value: '$ 1,212.00', percentage: '-20%', positive: false },
  ];

  return (
    <div className="card overall-portfolio-card">
      <div className="card-header">
        <h2>Overall Portfolio</h2>
        <div className="card-actions">
          <button className="btn-secondary">Withdraw</button>
          <button className="btn-primary">Deposit +</button>
        </div>
      </div>
      <div className="portfolio-stats-grid">
        {stats.map((stat, index) => (
          <PortfolioStat key={index} {...stat} />
        ))}
      </div>
    </div>
  );
};

export default OverallPortfolio;