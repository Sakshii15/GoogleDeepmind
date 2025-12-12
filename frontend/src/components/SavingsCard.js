import React from 'react';
import './SavingsCard.css';

function SavingsCard({ savings, query }) {
  if (!savings) return null;

  const { totalProducts, totalSavingsAmount, averageSavingsPercent, bestPlatform } = savings;

  const getPlatformColor = (platform) => {
    const colors = {
      blinkit: '#f8cb46',
      instamart: '#fc8019',
      zepto: '#e11d74',
      bigbasket: '#84c225'
    };
    return colors[platform] || '#667eea';
  };

  return (
    <div className="savings-card">
      <h2 className="savings-title">💰 Potential Savings on "{query}"</h2>
      
      <div className="savings-grid">
        <div className="savings-item">
          <div className="savings-value">₹{totalSavingsAmount}</div>
          <div className="savings-label">Max Savings</div>
        </div>

        <div className="savings-item">
          <div className="savings-value">{averageSavingsPercent}%</div>
          <div className="savings-label">Avg Savings</div>
        </div>

        <div className="savings-item">
          <div className="savings-value">{totalProducts}</div>
          <div className="savings-label">Products Compared</div>
        </div>

        <div className="savings-item best-platform">
          <div 
            className="savings-value platform-badge"
            style={{ background: getPlatformColor(bestPlatform.name) }}
          >
            {bestPlatform.name}
          </div>
          <div className="savings-label">
            Best Platform ({bestPlatform.count} lowest prices)
          </div>
        </div>
      </div>

      <div className="savings-message">
        <p>🎯 Save up to ₹{totalSavingsAmount} by buying each product from its cheapest platform!</p>
      </div>
    </div>
  );
}

export default SavingsCard;

