import React from 'react';
import './LoadingSpinner.css';

function LoadingSpinner() {
  return (
    <div className="loading-container">
      <div className="loading-spinner">
        <div className="spinner"></div>
        <p className="loading-text">Comparing prices across platforms...</p>
        <div className="loading-platforms">
          <span className="platform-dot blinkit"></span>
          <span className="platform-dot instamart"></span>
          <span className="platform-dot zepto"></span>
          <span className="platform-dot bigbasket"></span>
        </div>
      </div>
    </div>
  );
}

export default LoadingSpinner;

