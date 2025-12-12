import React, { useState, useEffect, forwardRef, useImperativeHandle } from 'react';
import './ShoppingCart.css';

const ShoppingCart = forwardRef(({ onCompareCart }, ref) => {
  const [cartItems, setCartItems] = useState([]);
  const [showCart, setShowCart] = useState(false);

  // Expose openCart method to parent via ref
  useImperativeHandle(ref, () => ({
    openCart: () => {
      setShowCart(true);
    }
  }));

  const addToCart = (product) => {
    const existingItem = cartItems.find(item => 
      item.name === product.name && item.brand === product.brand
    );

    if (existingItem) {
      setCartItems(cartItems.map(item =>
        item.name === product.name && item.brand === product.brand
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (index) => {
    setCartItems(cartItems.filter((_, i) => i !== index));
  };

  const updateQuantity = (index, quantity) => {
    if (quantity <= 0) {
      removeFromCart(index);
      return;
    }
    setCartItems(cartItems.map((item, i) => 
      i === index ? { ...item, quantity } : item
    ));
  };

  const getTotalItems = () => {
    return cartItems.reduce((sum, item) => sum + item.quantity, 0);
  };

  const getCartTotal = () => {
    return cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2);
  };

  const getItemTotal = (item) => {
    return (item.price * item.quantity).toFixed(2);
  };

  const handleCompareCart = () => {
    if (cartItems.length > 0) {
      onCompareCart(cartItems);
      setShowCart(false); // Close cart sidebar when comparing
    }
  };

  // Expose addToCart function globally for other components
  useEffect(() => {
    window.addToShoppingCart = addToCart;
    return () => {
      delete window.addToShoppingCart;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cartItems]);

  return (
    <>
      {/* Floating Cart Button */}
      <div className="floating-cart-button" onClick={() => setShowCart(!showCart)}>
        <span className="cart-icon">🛒</span>
        {cartItems.length > 0 && (
          <span className="cart-badge">{getTotalItems()}</span>
        )}
      </div>

      {/* Cart Drawer */}
      {showCart && (
        <>
          <div className="cart-overlay" onClick={() => setShowCart(false)} />
          <div className="cart-drawer">
            <div className="cart-header">
              <h2>🛒 Shopping Cart</h2>
              <button className="close-cart" onClick={() => setShowCart(false)}>✕</button>
            </div>

            <div className="cart-items">
              {cartItems.length === 0 ? (
                <div className="empty-cart">
                  <p>Your cart is empty</p>
                  <p className="cart-hint">Add products to compare cart totals across platforms</p>
                </div>
              ) : (
                <>
                  {cartItems.map((item, index) => (
                    <div key={index} className="cart-item">
                      <div className="cart-item-info">
                        <h4>{item.name}</h4>
                        <p className="cart-item-brand">{item.brand} • {item.size}</p>
                        <p className="cart-item-price">₹{item.price} × {item.quantity} = <strong>₹{getItemTotal(item)}</strong></p>
                      </div>
                      <div className="cart-item-controls">
                        <div className="quantity-controls">
                          <button onClick={() => updateQuantity(index, item.quantity - 1)}>−</button>
                          <span>{item.quantity}</span>
                          <button onClick={() => updateQuantity(index, item.quantity + 1)}>+</button>
                        </div>
                        <button className="remove-btn" onClick={() => removeFromCart(index)}>🗑️</button>
                      </div>
                    </div>
                  ))}
                </>
              )}
            </div>

            {cartItems.length > 0 && (
              <div className="cart-footer">
                <div className="cart-summary">
                  <div className="cart-summary-row">
                    <span className="summary-label">Items:</span>
                    <span className="summary-value">{getTotalItems()}</span>
                  </div>
                  <div className="cart-summary-row cart-total">
                    <span className="summary-label">Estimated Total:</span>
                    <span className="summary-value">₹{getCartTotal()}</span>
                  </div>
                  <p className="cart-note">*Prices based on lowest available. Compare for exact totals!</p>
                </div>
                <button className="compare-cart-btn" onClick={handleCompareCart}>
                  💰 Compare Cart Prices
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </>
  );
});

ShoppingCart.displayName = 'ShoppingCart';

export default ShoppingCart;

