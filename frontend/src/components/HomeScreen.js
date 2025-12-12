import React from 'react';
import './HomeScreen.css';

function HomeScreen({ onSearch }) {
  const platforms = [
    { name: 'Blinkit', icon: '🟡', color: '#f8cb46', delivery: '10-15 mins', url: 'https://blinkit.com' },
    { name: 'Instamart', icon: '🟠', color: '#fc8019', delivery: '15-20 mins', url: 'https://www.swiggy.com/instamart' },
    { name: 'Zepto', icon: '🔴', color: '#e11d74', delivery: '8-12 mins', url: 'https://www.zepto.com' },
    { name: 'BigBasket', icon: '🟢', color: '#84c225', delivery: '1-2 hours', url: 'https://www.bigbasket.com' }
  ];

  const quickCategories = [
    { name: 'Milk', emoji: '🥛', query: 'Milk', color: '#e3f2fd' },
    { name: 'Bread', emoji: '🍞', query: 'Bread', color: '#fff3e0' },
    { name: 'Eggs', emoji: '🥚', query: 'Eggs', color: '#f3e5f5' },
    { name: 'Rice', emoji: '🍚', query: 'Rice', color: '#e8f5e9' },
    { name: 'Atta', emoji: '🫓', query: 'Atta', color: '#fff9c4' },
    { name: 'Oil', emoji: '🛢️', query: 'Oil', color: '#fce4ec' },
    { name: 'Fruits', emoji: '🍎', query: 'Apple', color: '#ffebee' },
    { name: 'Vegetables', emoji: '🥕', query: 'Potato', color: '#e8f5e9' },
    { name: 'Chocolate', emoji: '🍫', query: 'Chocolate', color: '#fff3e0' },
    { name: 'Snacks', emoji: '🍿', query: 'Snacks', color: '#f1f8e9' },
    { name: 'Beverages', emoji: '🥤', query: 'Juice', color: '#e0f2f1' },
    { name: 'Spices', emoji: '🌶️', query: 'Spices', color: '#fff3e0' }
  ];

  const categories = [
    { name: 'Milk & Dairy', emoji: '🥛', query: 'Milk', description: 'Fresh dairy products' },
    { name: 'Bakery', emoji: '🍞', query: 'Bread', description: 'Fresh bread & pastries' },
    { name: 'Eggs', emoji: '🥚', query: 'Eggs', description: 'Farm fresh eggs' },
    { name: 'Rice & Grains', emoji: '🍚', query: 'Rice', description: 'Premium grains' },
    { name: 'Atta & Flour', emoji: '🫓', query: 'Atta', description: 'Wheat & flour' },
    { name: 'Cooking Oil', emoji: '🛢️', query: 'Oil', description: 'Cooking essentials' },
    { name: 'Fruits', emoji: '🍎', query: 'Apple', description: 'Fresh fruits' },
    { name: 'Vegetables', emoji: '🥕', query: 'Potato', description: 'Fresh vegetables' },
    { name: 'Snacks', emoji: '🍿', query: 'Snacks', description: 'Chips & snacks' },
    { name: 'Beverages', emoji: '🥤', query: 'Juice', description: 'Drinks & juices' },
    { name: 'Spices', emoji: '🌶️', query: 'Spices', description: 'Spices & masala' },
    { name: 'Personal Care', emoji: '🧴', query: 'Shampoo', description: 'Health & hygiene' }
  ];

  const offers = [
    { title: 'Save up to ₹50', description: 'On first order', code: 'FIRST50', color: '#ff6b6b' },
    { title: 'Extra 10% OFF', description: 'On cart above ₹500', code: 'SAVE10', color: '#4ecdc4' },
    { title: 'Free Delivery', description: 'On orders above ₹299', code: 'FREE299', color: '#95e1d3' },
    { title: 'Bank Offers', description: 'UPI & Cards', code: 'BANK20', color: '#f38181' }
  ];

  const popularProducts = [
    { name: 'Amul Milk', price: '58', savings: 'Save ₹12', query: 'Amul Milk' },
    { name: 'Britannia Bread', price: '35', savings: 'Save ₹8', query: 'Britannia Bread' },
    { name: 'Farm Eggs', price: '90', savings: 'Save ₹15', query: 'Eggs' },
    { name: 'Basmati Rice', price: '450', savings: 'Save ₹50', query: 'Basmati Rice' },
    { name: 'Sunflower Oil', price: '180', savings: 'Save ₹20', query: 'Sunflower Oil' },
    { name: 'Wheat Atta', price: '280', savings: 'Save ₹30', query: 'Wheat Atta' }
  ];

  return (
    <div className="home-screen">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            Compare Grocery Prices,<br />
            <span className="gradient-text">Save Money</span>
          </h1>
          <p className="hero-subtitle">
            Instantly compare prices across Blinkit, Instamart, Zepto & BigBasket.
            <br />
            Find the best deals and save on every purchase.
          </p>
          
          <div className="hero-search">
            <div className="search-box-large">
              <span className="search-icon-large">🔍</span>
              <input
                type="text"
                placeholder="Search for products... (e.g., Milk, Bread, Eggs)"
                className="search-input-large"
                onKeyPress={(e) => {
                  if (e.key === 'Enter' && e.target.value.trim()) {
                    onSearch(e.target.value.trim());
                  }
                }}
              />
              <button 
                className="search-button-large"
                onClick={(e) => {
                  const input = e.target.previousElementSibling;
                  if (input.value.trim()) {
                    onSearch(input.value.trim());
                  }
                }}
              >
                Compare Now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Categories - Horizontal Scroll */}
      <section className="quick-categories-section">
        <div className="section-header">
          <h2 className="section-title-left">Quick Search</h2>
        </div>
        <div className="quick-categories-scroll">
          {quickCategories.map((category, index) => (
            <button
              key={index}
              className="quick-category-item"
              onClick={() => onSearch(category.query)}
              style={{ backgroundColor: category.color }}
            >
              <span className="quick-category-emoji">{category.emoji}</span>
              <span className="quick-category-name">{category.name}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Offers Section */}
      <section className="offers-section">
        <div className="section-header">
          <h2 className="section-title-left">🎁 Best Offers</h2>
          <button className="see-all-btn">See All</button>
        </div>
        <div className="offers-grid">
          {offers.map((offer, index) => (
            <div key={index} className="offer-card" style={{ borderLeftColor: offer.color }}>
              <div className="offer-content">
                <div className="offer-title">{offer.title}</div>
                <div className="offer-description">{offer.description}</div>
                <div className="offer-code">Code: {offer.code}</div>
              </div>
              <div className="offer-icon" style={{ backgroundColor: offer.color + '20', color: offer.color }}>
                💰
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Popular Products Section */}
      <section className="popular-products-section">
        <div className="section-header">
          <h2 className="section-title-left">🔥 Popular Products</h2>
          <button className="see-all-btn">View All</button>
        </div>
        <div className="products-scroll">
          {popularProducts.map((product, index) => (
            <div key={index} className="product-card" onClick={() => onSearch(product.query)}>
              <div className="product-card-header">
                <div className="product-card-name">{product.name}</div>
                <div className="product-card-savings">{product.savings}</div>
              </div>
              <div className="product-card-price">₹{product.price}</div>
              <button className="product-card-btn">Compare</button>
            </div>
          ))}
        </div>
      </section>

      {/* Categories Grid Section */}
      <section className="categories-section">
        <div className="section-header">
          <h2 className="section-title-left">📦 Shop by Category</h2>
        </div>
        <div className="categories-grid">
          {categories.map((category, index) => (
            <button
              key={index}
              className="category-card"
              onClick={() => onSearch(category.query)}
            >
              <div className="category-card-content">
                <span className="category-emoji">{category.emoji}</span>
                <div className="category-info">
                  <span className="category-name">{category.name}</span>
                  <span className="category-description">{category.description}</span>
                </div>
              </div>
              <span className="category-arrow">→</span>
            </button>
          ))}
        </div>
      </section>

      {/* Platform Showcase */}
      <section className="platforms-section">
        <div className="section-header">
          <h2 className="section-title-left">🛒 Also compare prices from these platforms</h2>
        </div>
        <div className="platforms-grid">
          {platforms.map((platform, index) => (
            <div 
              key={index} 
              className="platform-card-large"
              style={{ borderColor: platform.color }}
            >
              <div className="platform-card-icon" style={{ backgroundColor: platform.color + '20' }}>
                <span style={{ fontSize: '3rem' }}>{platform.icon}</span>
              </div>
              <div className="platform-card-info">
                <h3 className="platform-card-name">{platform.name}</h3>
                <p className="platform-card-delivery">⚡ {platform.delivery}</p>
                <a
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="platform-explore-btn"
                  style={{ backgroundColor: platform.color, textDecoration: 'none', display: 'block' }}
                >
                  Explore
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works - Compact */}
      <section className="how-it-works-compact">
        <h2 className="section-title-center">How It Works</h2>
        <div className="steps-compact">
          <div className="step-compact">
            <div className="step-number-compact">1</div>
            <h4>Search</h4>
            <p>Find your product</p>
          </div>
          <div className="step-arrow-compact">→</div>
          <div className="step-compact">
            <div className="step-number-compact">2</div>
            <h4>Compare</h4>
            <p>See all prices</p>
          </div>
          <div className="step-arrow-compact">→</div>
          <div className="step-compact">
            <div className="step-number-compact">3</div>
            <h4>Save</h4>
            <p>Buy cheapest</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomeScreen;

