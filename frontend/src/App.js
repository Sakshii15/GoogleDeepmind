import React, { useState, useEffect, useRef, useCallback } from 'react';
import './App.css';
import SearchBar from './components/SearchBar';
import ProductComparison from './components/ProductComparison';
import LoadingSpinner from './components/LoadingSpinner';
import Header from './components/Header';
import HomeScreen from './components/HomeScreen';
import ShoppingCart from './components/ShoppingCart';
import CartComparisonResults from './components/CartComparisonResults';
import PaymentPage from './components/PaymentPage';
import HamburgerMenu from './components/HamburgerMenu';
import api from './services/api';
import { detectUserLocation } from './services/locationService';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [comparisonData, setComparisonData] = useState(null);
  const [cartComparisonData, setCartComparisonData] = useState(null);
  const [paymentData, setPaymentData] = useState(null);
  const [selectedPlatform, setSelectedPlatform] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showHome, setShowHome] = useState(true);
  const [location, setLocation] = useState({
    lat: '28.465204',
    lon: '77.06159',
    name: 'Gurugram, Haryana'
  });
  const [locationLoading, setLocationLoading] = useState(true);
  
  const cartRef = useRef(null);

  // Detect user location on component mount
  useEffect(() => {
    const detectLocation = async () => {
      setLocationLoading(true);
      try {
        const detectedLocation = await detectUserLocation();
        setLocation(detectedLocation);
        console.log('✅ Location set in app:', detectedLocation);
      } catch (err) {
        console.error('❌ Location detection failed:', err);
        // Keep default location
      } finally {
        setLocationLoading(false);
      }
    };

    detectLocation();
  }, []);

  const handleSearch = useCallback(async (query) => {
    if (!query.trim()) return;

    setLoading(true);
    setError(null);
    setSearchQuery(query);
    setShowHome(false); // Hide home screen when searching

    try {
      const data = await api.compareProducts(query, location.lat, location.lon);
      setComparisonData(data);
    } catch (err) {
      setError(err.message || 'Failed to fetch comparison data');
      console.error('Search error:', err);
    } finally {
      setLoading(false);
    }
  }, [location.lat, location.lon]);

  const handleLocationChange = (newLocation) => {
    setLocation(newLocation);
    if (searchQuery) {
      handleSearch(searchQuery);
    }
  };

  const handleCompareCart = async (cartItems) => {
    setLoading(true);
    setError(null);
    setShowHome(false);

    try {
      const response = await api.compareCart(cartItems, location.lat, location.lon);
      setCartComparisonData(response);
      setComparisonData(null); // Hide product comparison when showing cart comparison
    } catch (err) {
      setError(err.message || 'Failed to compare cart');
      console.error('Cart comparison error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleNavigate = (page) => {
    if (page === 'home') {
      setShowHome(true);
      setComparisonData(null);
      setCartComparisonData(null);
      setPaymentData(null);
      setSelectedPlatform(null);
      setSearchQuery('');
    } else if (page === 'compare' && comparisonData) {
      setShowHome(false);
      setCartComparisonData(null);
      setPaymentData(null);
    } else if (page === 'search') {
      setShowHome(false);
    }
  };

  const handleCheckout = (platform) => {
    setSelectedPlatform(platform);
    setPaymentData(cartComparisonData);
  };

  const handlePaymentBack = () => {
    setPaymentData(null);
    setSelectedPlatform(null);
  };

  const handlePaymentSuccess = (paymentResult) => {
    alert(`✅ Payment Successful!\n\nOrder ID: ${paymentResult.orderId}\nPayment Method: ${paymentResult.method}\nAmount: ₹${cartComparisonData?.platformTotals?.[selectedPlatform]?.total || '0.00'}\n\nThank you for your order!`);
    // Reset to home
    setShowHome(true);
    setComparisonData(null);
    setCartComparisonData(null);
    setPaymentData(null);
    setSelectedPlatform(null);
    setSearchQuery('');
  };

  const handleOpenCart = () => {
    // Trigger cart opening
    if (cartRef.current) {
      cartRef.current.openCart();
    }
  };

  // Setup quick search function for hamburger menu
  useEffect(() => {
    window.quickSearch = handleSearch;
    return () => {
      delete window.quickSearch;
    };
  }, [handleSearch]);

  return (
    <div className="App">
      {/* Hamburger Menu */}
      <HamburgerMenu 
        onNavigate={handleNavigate}
        onOpenCart={handleOpenCart}
      />
      
      <Header 
        location={location} 
        onLocationChange={handleLocationChange}
        loading={locationLoading}
      />
      
      <main className="main-content">
        {paymentData && selectedPlatform ? (
          <PaymentPage
            orderData={paymentData}
            platform={selectedPlatform}
            onBack={handlePaymentBack}
            onPaymentSuccess={handlePaymentSuccess}
          />
        ) : showHome ? (
          <HomeScreen onSearch={handleSearch} />
        ) : (
          <div className="container">
            {/* Only show SearchBar when NOT viewing cart comparison */}
            {!cartComparisonData && (
              <SearchBar 
                onSearch={handleSearch}
                initialQuery={searchQuery}
                loading={loading}
              />
            )}

            {error && (
              <div className="error-message">
                <p>⚠️ {error}</p>
                <button onClick={() => handleSearch(searchQuery)}>
                  Try Again
                </button>
              </div>
            )}

            {loading && <LoadingSpinner />}

            {!loading && comparisonData && (
              <>
                <ProductComparison 
                  data={comparisonData}
                  query={searchQuery}
                />
              </>
            )}

            {!loading && cartComparisonData && !paymentData && (
              <CartComparisonResults 
                data={cartComparisonData}
                onCheckout={handleCheckout}
              />
            )}

            {!paymentData && (
              <button 
                className="back-to-home"
                onClick={() => {
                  setShowHome(true);
                  setComparisonData(null);
                  setCartComparisonData(null);
                  setSearchQuery('');
                }}
              >
                ← Back to Home
              </button>
            )}
          </div>
        )}
      </main>

      {/* Shopping Cart - Always visible */}
      <ShoppingCart ref={cartRef} onCompareCart={handleCompareCart} />

      <footer className="footer">
        <p>Grocery Price Comparator - Compare and Save</p>
        <p className="disclaimer">
          Prices are indicative and may vary. Please verify on the respective platforms.
        </p>
      </footer>
    </div>
  );
}

export default App;

