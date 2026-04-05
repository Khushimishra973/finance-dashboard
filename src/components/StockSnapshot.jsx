import React from 'react';
import './StockSnapshot.css';
import * as Icons from 'lucide-react';

// FIX: StatRow must be defined before or inside this file to be used
const StatRow = ({ label, value }) => (
  <div className="stat-row">
    <div className="stat-label">{label}</div>
    <div className="stat-value">{value}</div>
  </div>
);

const StockSnapshot = () => {
  return (
    <div className="card stock-snapshot-card">
      <div className="sidebar-stock-info">
        {/* FIX: Using an Icon instead of the broken SVG file */}
        <div className="stock-logo-fallback small">
          <Icons.Orbit size={20} color="#fff" />
        </div>
        <div className="stock-details">
          <div className="stock-name">Origin Game Inc.</div>
          <div className="ticker">(OREA)</div>
        </div>
      </div>

      <div className="my-portfolio-section">
        <div className="section-label">My Portfolio</div>
        <div className="my-portfolio-value">$ 8,089.00</div>
        <div className="official-website-link">
          Official Website <Icons.ArrowRight size={12} />
        </div>
      </div>

      <div className="holder-distribution">
        <div className="chart-placeholder">
           {/* Placeholder for the donut chart */}
           <div className="donut-temp" />
        </div>
      </div>

      <div className="date-picker-button">
        08 Nov - 17 Nov <Icons.ChevronDown size={14} />
      </div>

      <div className="sidebar-stats">
        {/* These will now work because StatRow is defined above */}
        <StatRow label="Prev Close" value="$ 17,112.00" />
        <StatRow label="% Change" value="+26%" />
        <StatRow label="Market Cap" value="$ 28 M USD" />
        <StatRow label="PE Ratio" value="14.28%" />
      </div>

      <div className="sidebar-actions">
        <button className="btn-secondary full-width">Sell Stock</button>
        <button className="btn-primary full-width">Buy Stock</button>
      </div>
    </div>
  );
};

export default StockSnapshot;