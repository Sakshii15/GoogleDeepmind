import React, { useState } from 'react';
import './HamburgerMenu.css';

function HamburgerMenu({ onNavigate, onOpenCart }) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleNavigation = (page) => {
    onNavigate(page);
    setIsOpen(false);
  };

  const handleCartClick = () => {
    if (onOpenCart) {
      onOpenCart();
    }
    setIsOpen(false);
  };

  return (
    <>
      {/* Hamburger Button */}
      <button 
        className={`hamburger-btn ${isOpen ? 'open' : ''}`}
        onClick={toggleMenu}
        aria-label="Menu"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      {/* Overlay */}
      {isOpen && <div className="menu-overlay" onClick={toggleMenu} />}

      {/* Sidebar Menu */}
      <div className={`sidebar-menu ${isOpen ? 'open' : ''}`}>
        <div className="menu-header">
          <h2>🛒 Menu</h2>
          <button className="close-menu-btn" onClick={toggleMenu}>✕</button>
        </div>

        <nav className="menu-nav">
          <button 
            className="menu-item"
            onClick={() => handleNavigation('home')}
          >
            <span className="menu-icon">🏠</span>
            <span className="menu-text">Home</span>
          </button>

          <button 
            className="menu-item"
            onClick={handleCartClick}
          >
            <span className="menu-icon">🛒</span>
            <span className="menu-text">Shopping Cart</span>
          </button>

          <button 
            className="menu-item"
            onClick={() => handleNavigation('compare')}
          >
            <span className="menu-icon">📊</span>
            <span className="menu-text">Price Comparison</span>
          </button>

          <div className="menu-divider"></div>

          <div className="menu-section">
            <h3 className="menu-section-title">Quick Search</h3>
            <button 
              className="menu-item secondary"
              onClick={() => {
                handleNavigation('search');
                if (window.quickSearch) window.quickSearch('milk');
              }}
            >
              <span className="menu-icon">🥛</span>
              <span className="menu-text">Milk</span>
            </button>
            <button 
              className="menu-item secondary"
              onClick={() => {
                handleNavigation('search');
                if (window.quickSearch) window.quickSearch('bread');
              }}
            >
              <span className="menu-icon">🍞</span>
              <span className="menu-text">Bread</span>
            </button>
            <button 
              className="menu-item secondary"
              onClick={() => {
                handleNavigation('search');
                if (window.quickSearch) window.quickSearch('eggs');
              }}
            >
              <span className="menu-icon">🥚</span>
              <span className="menu-text">Eggs</span>
            </button>
            <button 
              className="menu-item secondary"
              onClick={() => {
                handleNavigation('search');
                if (window.quickSearch) window.quickSearch('rice');
              }}
            >
              <span className="menu-icon">🍚</span>
              <span className="menu-text">Rice</span>
            </button>
          </div>

          <div className="menu-divider"></div>

          <div className="menu-section">
            <h3 className="menu-section-title">Features</h3>
            <div className="menu-features">
              <div className="feature-badge">💰 Best Prices</div>
              <div className="feature-badge">🚀 Fast Delivery</div>
              <div className="feature-badge">💳 Coupons</div>
              <div className="feature-badge">📈 Price Trends</div>
            </div>
          </div>
        </nav>

        <div className="menu-footer">
          <p>Compare. Save. Shop Smart.</p>
          <p className="menu-version">v1.0.0</p>
        </div>
      </div>
    </>
  );
}

export default HamburgerMenu;



