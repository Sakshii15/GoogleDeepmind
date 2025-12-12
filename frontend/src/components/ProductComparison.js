import React from 'react';
import './ProductComparison.css';

function ProductComparison({ data, query }) {
  if (!data || !data.groupedProducts) return null;

  const { groupedProducts, coupons } = data;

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

  return (
    <div className="product-comparison">
      <h2 className="comparison-title">📊 Price Comparison Results</h2>
      
      {/* Coupons Banner */}
      {coupons && Object.keys(coupons).some(p => coupons[p]) && (
        <div className="coupons-banner">
          <h3>💸 Available Coupons & Offers</h3>
          <div className="coupons-grid">
            {Object.entries(coupons).map(([platform, coupon]) => {
              if (!coupon) return null;
              return (
                <div key={platform} className="coupon-card">
                  <div className="coupon-platform">{platform.charAt(0).toUpperCase() + platform.slice(1)}</div>
                  <div className="coupon-code">{coupon.code}</div>
                  <div className="coupon-desc">{coupon.description}</div>
                  <div className="coupon-discount">Save ₹{coupon.calculatedDiscount}</div>
                </div>
              );
            })}
          </div>
        </div>
      )}
      
      {groupedProducts.length === 0 ? (
        <div className="no-results">
          <p>No products found for "{query}"</p>
          <p>Try searching for something else like milk, bread, or eggs</p>
        </div>
      ) : (
        <div className="products-grid-compact">
          {groupedProducts.map((group, index) => {
            // Find the lowest price variant
            const lowestVariant = group.variants.reduce((lowest, current) => 
              parseFloat(current.price) < parseFloat(lowest.price) ? current : lowest
            );
            
            return (
              <div key={index} className="product-card-compact">
                <div className="product-header-compact">
                  <div className="product-info-compact">
                    <h3 className="product-name-compact">{group.name}</h3>
                    <div className="product-meta-compact">
                      {group.brand && <span className="product-brand-compact">{group.brand}</span>}
                      <span className="product-unit-compact">{group.unit}</span>
                    </div>
                  </div>
                  <div className="product-actions-compact">
                    {group.savingsAmount > 0 && (
                      <div className="savings-badge-compact">
                        Save ₹{group.savingsAmount}
                      </div>
                    )}
                    <button 
                      className="add-to-cart-btn-compact"
                      onClick={() => {
                        if (window.addToShoppingCart) {
                          window.addToShoppingCart({
                            name: group.name,
                            brand: group.brand,
                            size: group.unit,
                            price: parseFloat(lowestVariant.price),
                            platform: lowestVariant.platform,
                            id: lowestVariant.id
                          });
                        }
                      }}
                      title="Add to cart"
                    >
                      <span>🛒</span>
                      <span>Add</span>
                    </button>
                  </div>
                </div>

                <div className="platforms-row-compact">
                  {group.variants.map((variant, vIndex) => {
                    const isLowest = variant.price === lowestVariant.price;
                    const platformName = variant.platform.charAt(0).toUpperCase() + variant.platform.slice(1);
                    return (
                      <div 
                        key={vIndex} 
                        className={`platform-compact ${isLowest ? 'lowest-price' : ''}`}
                      >
                        <div className="platform-header-mini">
                          <div className="platform-icon-compact">
                            {getPlatformLogo(variant.platform)}
                          </div>
                          <span className="platform-name-compact" style={{ color: getPlatformColor(variant.platform) }}>
                            {platformName}
                          </span>
                        </div>
                        <div className="platform-price-compact">
                          <span className="price-value-compact">₹{variant.price}</span>
                          {variant.mrp && variant.mrp > variant.price && (
                            <span className="price-mrp-compact">₹{variant.mrp}</span>
                          )}
                        </div>
                        {variant.discount && (
                          <span className="discount-compact">{variant.discount}%</span>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Cheaper Alternatives Section */}
                {group.alternatives && group.alternatives.length > 0 && (
                <div className="alternatives-section">
                  <h4>💡 Cheaper Alternatives</h4>
                  <p className="alternatives-subtitle">Save more with these similar products</p>
                  {group.alternatives.map((alt, altIndex) => (
                    <div key={altIndex} className="alternative-item">
                      <div className="alt-main-content">
                        <div className="alt-product-info">
                          <strong>{alt.product.name}</strong>
                          <span className="alt-brand">{alt.product.brand}</span>
                          <span className="alt-size">{alt.product.size}</span>
                        </div>
                        <div className="alt-savings">
                          <span className="alt-price">₹{alt.product.price}</span>
                          <span className="alt-save">💰 Save ₹{alt.savings.amount || alt.savings.perUnit}</span>
                        </div>
                      </div>
                      <div className="alt-reason">{alt.reason}</div>
                      <button 
                        className="add-alternative-btn"
                        onClick={() => {
                          if (window.addToShoppingCart) {
                            window.addToShoppingCart({
                              name: alt.product.name,
                              brand: alt.product.brand,
                              size: alt.product.size,
                              price: parseFloat(alt.product.price)
                            });
                          }
                        }}
                        title="Add this cheaper alternative to cart"
                      >
                        🛒 Add to Cart
                      </button>
                    </div>
                  ))}
                </div>
                )}

                {/* Price History Trend */}
                {group.priceHistory && Object.keys(group.priceHistory).length > 0 && (
                  <div className="price-history-section">
                    <h4>📈 Price Trends (14 days)</h4>
                    <div className="trends-grid">
                      {Object.entries(group.priceHistory).map(([platform, trend]) => {
                        if (trend.trend === 'insufficient_data') return null;
                        return (
                          <div key={platform} className={`trend-item trend-${trend.trend}`}>
                            <span className="trend-platform">{platform}</span>
                            <span className={`trend-indicator ${trend.trend}`}>
                              {trend.trend === 'increasing' && '📈'}
                              {trend.trend === 'decreasing' && '📉'}
                              {trend.trend === 'stable' && '➡️'}
                              {trend.priceChange}%
                            </span>
                            {trend.isAtLowest && <span className="lowest-badge">🔥 Lowest!</span>}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default ProductComparison;

