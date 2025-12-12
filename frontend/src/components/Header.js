import React, { useState } from 'react';
import './Header.css';
import LocationPicker from './LocationPicker';

function Header({ location, onLocationChange, loading = false }) {
  const [showLocationPicker, setShowLocationPicker] = useState(false);

  return (
    <>
      <header className="header">
        <div className="header-container">
          <div className="logo">
            <h1>🛒 Grocery Comparator</h1>
            <p className="tagline">Compare. Save. Shop Smart.</p>
          </div>
          
          <div 
            className="location-info clickable"
            onClick={() => setShowLocationPicker(true)}
            title={`Current: ${location.name} (Click to change)`}
          >
            <span className="location-icon">📍</span>
            {loading ? (
              <span className="location-text loading">
                <span className="location-spinner"></span>
                Detecting location...
              </span>
            ) : (
              <span className="location-text" title={`Coordinates: ${location.lat}, ${location.lon}`}>
                {location.name}
              </span>
            )}
            <span className="edit-icon">✏️</span>
          </div>
        </div>
      </header>

      {showLocationPicker && (
        <LocationPicker
          currentLocation={location}
          onLocationSelect={(newLocation) => {
            onLocationChange(newLocation);
            setShowLocationPicker(false);
          }}
          onClose={() => setShowLocationPicker(false)}
        />
      )}
    </>
  );
}

export default Header;



