import React from 'react';
import './CartComparisonResults.css';

function CartComparisonResults({ data, onCheckout }) {
  if (!data) return null;

  const { platformTotals, bestPlatform, splitRecommendation, savings } = data;

  const getPlatformColor = (platform) => {
    const colors = {
      blinkit: '#f8cb46',
      instamart: '#fc8019',
      zepto: '#e11d74',
      bigbasket: '#84c225'
    };
    return colors[platform] || '#667eea';
  };

  const getPlatformLogo = (platform) => {
    const logos = {
      blinkit: '🟡',
      instamart: '🟠',
      zepto: '🔴',
      bigbasket: '🟢'
    };
    return logos[platform] || '🛒';
  };

  const getPlatformUrl = (platform) => {
    const urls = {
      blinkit: 'https://blinkit.com',
      instamart: 'https://www.swiggy.com/instamart',
      zepto: 'https://www.zepto.com',
      bigbasket: 'https://www.bigbasket.com'
    };
    return urls[platform] || '#';
  };

  const handleCheckout = (platform) => {
    if (onCheckout) {
      // Navigate to payment page
      onCheckout(platform);
    } else {
      // Fallback: open platform website
      const url = getPlatformUrl(platform);
      window.open(url, '_blank');
    }
  };

  return (
    <div className="cart-comparison-results">
      <h2 className="cart-comparison-title">🛒 Cart Price Comparison</h2>

      {/* Best Platform Card */}
      <div className="best-platform-card">
        <div className="best-platform-header">
          <span className="trophy">🏆</span>
          <h3>Best Platform</h3>
        </div>
        <div className="best-platform-details">
          <div className="platform-info-large">
            <span className="platform-logo-large">
              {getPlatformLogo(bestPlatform.name)}
            </span>
            <span 
              className="platform-name-large"
              style={{ color: getPlatformColor(bestPlatform.name) }}
            >
              {bestPlatform.name?.charAt(0).toUpperCase() + bestPlatform.name?.slice(1)}
            </span>
          </div>
          <div className="cart-items-count">
            <span className="items-label">Total Items:</span>
            <span className="items-count">{bestPlatform.itemCount} items</span>
          </div>
          <div className="best-platform-price">
            <span className="total-label">Final Total</span>
            <span className="total-amount">₹{bestPlatform.total}</span>
          </div>
          <div className="savings-highlight">
            💰 Save ₹{bestPlatform.savings.amount} ({bestPlatform.savings.percentage}%)
          </div>
          <button 
            className="checkout-btn-large"
            onClick={() => handleCheckout(bestPlatform.name)}
            style={{ backgroundColor: getPlatformColor(bestPlatform.name) }}
          >
            🚀 Proceed to Checkout on {bestPlatform.name?.charAt(0).toUpperCase() + bestPlatform.name?.slice(1)}
          </button>
        </div>
      </div>

      {/* All Platforms Comparison */}
      <div className="platforms-comparison-grid">
        {Object.entries(platformTotals).map(([platform, data]) => {
          const isBest = platform === bestPlatform.name;
          
          return (
            <div 
              key={platform}
              className={`platform-card ${isBest ? 'best-card' : ''}`}
              style={{ borderColor: isBest ? getPlatformColor(platform) : '#e5e7eb' }}
            >
              <div className="platform-card-header">
                <span className="platform-logo">{getPlatformLogo(platform)}</span>
                <span 
                  className="platform-name"
                  style={{ color: getPlatformColor(platform) }}
                >
                  {data.platformName}
                </span>
                {isBest && <span className="best-badge">BEST</span>}
              </div>

              <div className="platform-breakdown">
                <div className="breakdown-row">
                  <span>Subtotal ({data.itemCount} items)</span>
                  <span>₹{data.subtotal}</span>
                </div>
                <div className="breakdown-row">
                  <span>Delivery Fee</span>
                  <span>₹{data.deliveryFee}</span>
                </div>
                {parseFloat(data.couponDiscount) > 0 && (
                  <div className="breakdown-row discount-row">
                    <span>💸 Coupon: {data.bestCoupon?.code}</span>
                    <span className="discount-value">-₹{data.couponDiscount}</span>
                  </div>
                )}
                {parseFloat(data.bankDiscount) > 0 && (
                  <div className="breakdown-row discount-row">
                    <span>🏦 Bank Offer</span>
                    <span className="discount-value">-₹{data.bankDiscount}</span>
                  </div>
                )}
                <div className="breakdown-total">
                  <span>Final Total</span>
                  <span>₹{data.total}</span>
                </div>
              </div>

              {data.unavailableItems.length > 0 && (
                <div className="unavailable-items">
                  <small>⚠️ {data.unavailableItems.length} item(s) unavailable</small>
                </div>
              )}

              <button 
                className={`checkout-btn ${isBest ? 'checkout-btn-best' : ''}`}
                onClick={() => handleCheckout(platform)}
                style={{ 
                  borderColor: getPlatformColor(platform),
                  backgroundColor: isBest ? getPlatformColor(platform) : 'transparent',
                  color: isBest ? '#fff' : getPlatformColor(platform)
                }}
              >
                {isBest ? '🚀 Checkout Here' : 'View on ' + data.platformName}
              </button>
            </div>
          );
        })}
      </div>

      {/* Smart Split Recommendation */}
      {splitRecommendation.recommended && (
        <div className="split-recommendation">
          <div className="split-header">
            <span className="split-icon">🧠</span>
            <h3>Smart Split Recommendation</h3>
          </div>
          <p className="split-description">
            Buy different items from different platforms to maximize savings!
          </p>
          
          <div className="split-strategies">
            {splitRecommendation.strategies.map((strategy, index) => (
              <div 
                key={index}
                className="split-strategy-card"
                style={{ borderLeftColor: getPlatformColor(strategy.platform) }}
              >
                <div className="strategy-platform">
                  <span className="platform-logo">{getPlatformLogo(strategy.platform)}</span>
                  <span className="platform-name">{strategy.platformName}</span>
                </div>
                <div className="strategy-items">
                  {strategy.items.map((item, idx) => (
                    <div key={idx} className="strategy-item">
                      <span>{item.name} × {item.quantity}</span>
                      <span>₹{(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                <div className="strategy-total">
                  <span>Subtotal</span>
                  <span>₹{strategy.subtotal.toFixed(2)}</span>
                </div>
                <div className="strategy-delivery">
                  <span>+ Delivery</span>
                  <span>₹{strategy.deliveryFee}</span>
                </div>
                <div className="strategy-final">
                  <span>Total</span>
                  <span>₹{strategy.total.toFixed(2)}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="split-summary">
            <div className="split-total">
              <span>Split Order Total</span>
              <span className="split-amount">₹{splitRecommendation.totalCost}</span>
            </div>
            <div className="split-note">
              💡 Total delivery fees: ₹{splitRecommendation.totalDeliveryFees}
            </div>
          </div>
        </div>
      )}

      {/* Savings Summary */}
      <div className="savings-summary">
        <h4>💰 Savings Potential</h4>
        <div className="savings-range">
          <span>Price Range: ₹{savings.minTotal} - ₹{savings.maxTotal}</span>
          <span className="savings-highlight-large">
            Save up to ₹{savings.savingsRange} ({savings.savingsPercentage}%)
          </span>
        </div>
      </div>
    </div>
  );
}

export default CartComparisonResults;

