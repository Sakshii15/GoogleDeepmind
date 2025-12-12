import React, { useState, useEffect, useRef } from 'react';
import './LocationPicker.css';
import { reverseGeocode } from '../services/locationService';

function LocationPicker({ currentLocation, onLocationSelect, onClose }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState('search'); // 'search', 'coordinates', 'current'
  const [manualLat, setManualLat] = useState('');
  const [manualLon, setManualLon] = useState('');
  const searchTimeoutRef = useRef(null);

  // Popular cities in India
  const popularCities = [
    { name: 'Mumbai, Maharashtra', lat: '19.0760', lon: '72.8777' },
    { name: 'Delhi, Delhi', lat: '28.6139', lon: '77.2090' },
    { name: 'Bangalore, Karnataka', lat: '12.9716', lon: '77.5946' },
    { name: 'Hyderabad, Telangana', lat: '17.3850', lon: '78.4867' },
    { name: 'Chennai, Tamil Nadu', lat: '13.0827', lon: '80.2707' },
    { name: 'Kolkata, West Bengal', lat: '22.5726', lon: '88.3639' },
    { name: 'Pune, Maharashtra', lat: '18.5204', lon: '73.8567' },
    { name: 'Ahmedabad, Gujarat', lat: '23.0225', lon: '72.5714' },
    { name: 'Jaipur, Rajasthan', lat: '26.9124', lon: '75.7873' },
    { name: 'Gurugram, Haryana', lat: '28.465204', lon: '77.06159' },
    { name: 'Noida, Uttar Pradesh', lat: '28.5355', lon: '77.3910' },
    { name: 'Chandigarh, Chandigarh', lat: '30.7333', lon: '76.7794' }
  ];

  // Search for locations using Nominatim
  useEffect(() => {
    if (searchQuery.length < 3) {
      setSuggestions([]);
      return;
    }

    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }

    searchTimeoutRef.current = setTimeout(async () => {
      setLoading(true);
      try {
        const response = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(searchQuery)}&limit=5&countrycodes=in&addressdetails=1`,
          {
            headers: {
              'User-Agent': 'GroceryComparator/1.0'
            }
          }
        );

        if (response.ok) {
          const data = await response.json();
          const formattedSuggestions = data.map(item => ({
            name: item.display_name.split(',').slice(0, 3).join(', '),
            lat: item.lat,
            lon: item.lon,
            fullName: item.display_name
          }));
          setSuggestions(formattedSuggestions);
        }
      } catch (error) {
        console.error('Location search error:', error);
      } finally {
        setLoading(false);
      }
    }, 500);

    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }
    };
  }, [searchQuery]);

  const handleSelectLocation = (location) => {
    onLocationSelect({
      lat: location.lat,
      lon: location.lon,
      name: location.name
    });
    onClose();
  };

  const handleUseCurrentLocation = async () => {
    setLoading(true);
    try {
      if (!navigator.geolocation) {
        alert('Geolocation is not supported by your browser');
        return;
      }

      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const lat = position.coords.latitude.toString();
          const lon = position.coords.longitude.toString();
          const locationName = await reverseGeocode(lat, lon);
          
          handleSelectLocation({
            lat,
            lon,
            name: locationName
          });
        },
        (error) => {
          alert('Unable to detect your location. Please try selecting manually.');
          setLoading(false);
        }
      );
    } catch (error) {
      console.error('Current location error:', error);
      setLoading(false);
    }
  };

  const handleManualCoordinates = async () => {
    if (!manualLat || !manualLon) {
      alert('Please enter both latitude and longitude');
      return;
    }

    const lat = parseFloat(manualLat);
    const lon = parseFloat(manualLon);

    if (isNaN(lat) || isNaN(lon)) {
      alert('Please enter valid coordinates');
      return;
    }

    if (lat < -90 || lat > 90 || lon < -180 || lon > 180) {
      alert('Invalid coordinates. Latitude must be between -90 and 90, Longitude between -180 and 180');
      return;
    }

    setLoading(true);
    try {
      const locationName = await reverseGeocode(manualLat, manualLon);
      handleSelectLocation({
        lat: manualLat,
        lon: manualLon,
        name: locationName
      });
    } catch (error) {
      console.error('Reverse geocode error:', error);
      handleSelectLocation({
        lat: manualLat,
        lon: manualLon,
        name: `Location (${parseFloat(manualLat).toFixed(4)}, ${parseFloat(manualLon).toFixed(4)})`
      });
    }
  };

  return (
    <div className="location-picker-overlay" onClick={onClose}>
      <div className="location-picker-modal" onClick={(e) => e.stopPropagation()}>
        <div className="location-picker-header">
          <h3>📍 Select Location</h3>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        <div className="location-picker-tabs">
          <button
            className={`tab-btn ${selectedMethod === 'search' ? 'active' : ''}`}
            onClick={() => setSelectedMethod('search')}
          >
            🔍 Search
          </button>
          <button
            className={`tab-btn ${selectedMethod === 'coordinates' ? 'active' : ''}`}
            onClick={() => setSelectedMethod('coordinates')}
          >
            📐 Coordinates
          </button>
          <button
            className={`tab-btn ${selectedMethod === 'current' ? 'active' : ''}`}
            onClick={() => setSelectedMethod('current')}
          >
            📍 Current
          </button>
        </div>

        <div className="location-picker-content">
          {/* Search Method */}
          {selectedMethod === 'search' && (
            <div className="search-method">
              <div className="search-input-wrapper">
                <input
                  type="text"
                  placeholder="Search for city, area, or landmark..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="location-search-input"
                  autoFocus
                />
                {loading && <span className="search-spinner"></span>}
              </div>

              {/* Popular Cities */}
              {searchQuery.length < 3 && (
                <div className="popular-cities-section">
                  <h4>Popular Cities</h4>
                  <div className="popular-cities-grid">
                    {popularCities.map((city, index) => (
                      <button
                        key={index}
                        className="popular-city-btn"
                        onClick={() => handleSelectLocation(city)}
                      >
                        {city.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Search Suggestions */}
              {suggestions.length > 0 && (
                <div className="suggestions-list">
                  {suggestions.map((suggestion, index) => (
                    <button
                      key={index}
                      className="suggestion-item"
                      onClick={() => handleSelectLocation(suggestion)}
                    >
                      <span className="suggestion-icon">📍</span>
                      <span className="suggestion-text">{suggestion.name}</span>
                    </button>
                  ))}
                </div>
              )}

              {searchQuery.length >= 3 && suggestions.length === 0 && !loading && (
                <div className="no-results">
                  No locations found. Try a different search term.
                </div>
              )}
            </div>
          )}

          {/* Coordinates Method */}
          {selectedMethod === 'coordinates' && (
            <div className="coordinates-method">
              <div className="coordinates-input-group">
                <label>Latitude</label>
                <input
                  type="number"
                  placeholder="e.g., 28.4652"
                  value={manualLat}
                  onChange={(e) => setManualLat(e.target.value)}
                  className="coordinate-input"
                  step="any"
                />
              </div>
              <div className="coordinates-input-group">
                <label>Longitude</label>
                <input
                  type="number"
                  placeholder="e.g., 77.0616"
                  value={manualLon}
                  onChange={(e) => setManualLon(e.target.value)}
                  className="coordinate-input"
                  step="any"
                />
              </div>
              <button
                className="use-coordinates-btn"
                onClick={handleManualCoordinates}
                disabled={loading || !manualLat || !manualLon}
              >
                {loading ? 'Processing...' : 'Use These Coordinates'}
              </button>
              <small className="coordinates-hint">
                Enter latitude (-90 to 90) and longitude (-180 to 180)
              </small>
            </div>
          )}

          {/* Current Location Method */}
          {selectedMethod === 'current' && (
            <div className="current-location-method">
              <div className="current-location-icon">📍</div>
              <h4>Use Your Current Location</h4>
              <p>We'll detect your location using your device's GPS</p>
              <button
                className="detect-location-btn"
                onClick={handleUseCurrentLocation}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="location-spinner"></span>
                    Detecting...
                  </>
                ) : (
                  'Detect My Location'
                )}
              </button>
              <small className="location-hint">
                Make sure location services are enabled in your browser
              </small>
            </div>
          )}
        </div>

        {/* Current Location Display */}
        <div className="current-location-display">
          <span className="current-label">Current:</span>
          <span className="current-location-name">{currentLocation.name}</span>
        </div>
      </div>
    </div>
  );
}

export default LocationPicker;

