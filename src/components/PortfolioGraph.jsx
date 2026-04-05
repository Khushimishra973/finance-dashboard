// File: src/components/PortfolioGraph.jsx

import React from 'react';
import './PortfolioGraph.css';
import * as Icons from 'lucide-react';
import graphVideo from '../assets/graph.mp4';

const TimeFilter = ({ active, children }) => (
  <button className={`time-filter ${active ? 'active' : ''}`}>
    {children}
  </button>
);

const PortfolioGraph = () => {
  const timeRanges = ['1D', '1W', '1M', '1Y', 'MAX'];

return (
    <div className="card portfolio-graph-card">
      <div className="card-header">
        <div className="stock-info">
          {/* REPLACED SVG WITH ICON */}
          <div className="stock-logo-fallback">
            <Icons.Orbit size={24} color="#fff" />
          </div>
          <div className="stock-details">
            <div className="stock-title">
              Origin Game EA Inc. <span className="ticker">(OREA)</span>
            </div>
            <div className="stock-price">
              $ 28,089.00
              <span className="price-change pos">
                <Icons.MoveUp size={10} />
                +26%
              </span>
            </div>
          </div>
        </div>

        <div className="graph-controls">
          <div className="time-filters">
            {timeRanges.map((range) => (
              <TimeFilter key={range} active={range === '1M'}>
                {range}
              </TimeFilter>
            ))}
          </div>
          <div className="icon-actions">
            <Icons.CalendarDays size={18} />
            <Icons.Star size={18} />
            <Icons.Settings2 size={18} />
          </div>
        </div>
      </div>

 <div className="graph-plot-area">
  {/* Add this container to manage the crop */}
  <div className="video-crop-container">
    <video 
      autoPlay 
      loop 
      muted 
      playsInline 
      className="graph-video"
    >
      <source src={graphVideo} type="video/mp4" />
      Your browser does not support the video tag.
    </video>
  </div>
</div>
    </div>
  );
};

export default PortfolioGraph;