/**
 * Location Service - Handles geolocation and reverse geocoding
 */

/**
 * Get user's current location using browser geolocation API
 */
export const getCurrentLocation = () => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported by your browser'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          lat: position.coords.latitude.toString(),
          lon: position.coords.longitude.toString(),
          accuracy: position.coords.accuracy
        });
      },
      (error) => {
        let errorMessage = 'Unable to detect location';
        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = 'Location access denied. Using default location.';
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessage = 'Location information unavailable.';
            break;
          case error.TIMEOUT:
            errorMessage = 'Location request timed out.';
            break;
          default:
            errorMessage = 'An unknown error occurred.';
            break;
        }
        reject(new Error(errorMessage));
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000 // Cache for 1 minute
      }
    );
  });
};

/**
 * Reverse geocode coordinates to get location name
 * Uses OpenStreetMap Nominatim API (free, no API key required)
 */
export const reverseGeocode = async (lat, lon) => {
  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=10&addressdetails=1`,
      {
        headers: {
          'User-Agent': 'GroceryComparator/1.0'
        }
      }
    );

    if (!response.ok) {
      throw new Error('Failed to fetch location name');
    }

    const data = await response.json();
    
    // Extract location name from response
    if (data.address) {
      const address = data.address;
      
      // For Indian addresses, try multiple fields in priority order
      // City/District level
      const city = address.city || 
                   address.town || 
                   address.village || 
                   address.suburb ||
                   address.district ||
                   address.county;
      
      // State level
      const state = address.state || 
                    address.region || 
                    address.state_district;
      
      // Area/Locality level (for more specific locations)
      const area = address.neighbourhood || 
                   address.locality ||
                   address.road;
      
      let locationName = '';
      
      // Priority 1: City + State (most common format)
      if (city && state) {
        locationName = `${city}, ${state}`;
      }
      // Priority 2: Area + City (for specific localities)
      else if (area && city) {
        locationName = `${area}, ${city}`;
      }
      // Priority 3: Just city
      else if (city) {
        locationName = city;
      }
      // Priority 4: Just state
      else if (state) {
        locationName = state;
      }
      // Priority 5: Parse from display_name
      else {
        const displayParts = data.display_name?.split(',') || [];
        // Try to get meaningful parts (skip postal codes, country, etc.)
        const meaningfulParts = displayParts
          .filter(part => {
            const trimmed = part.trim();
            // Skip if it's a postal code, country, or too short
            return trimmed.length > 2 && 
                   !/^\d+$/.test(trimmed) && 
                   trimmed.toLowerCase() !== 'india';
          })
          .slice(0, 2); // Take first 2 meaningful parts
        
        locationName = meaningfulParts.length > 0 
          ? meaningfulParts.join(', ') 
          : displayParts[0] || 'Current Location';
      }
      
      return locationName.trim();
    }
    
    // Fallback: parse display_name intelligently
    if (data.display_name) {
      const parts = data.display_name.split(',');
      // Filter out postal codes and country, take first 2-3 meaningful parts
      const meaningfulParts = parts
        .filter(part => {
          const trimmed = part.trim();
          return trimmed.length > 2 && 
                 !/^\d+$/.test(trimmed) && 
                 trimmed.toLowerCase() !== 'india';
        })
        .slice(0, 2);
      
      return meaningfulParts.length > 0 
        ? meaningfulParts.join(', ').trim()
        : parts[0]?.trim() || 'Current Location';
    }
    
    return 'Current Location';
  } catch (error) {
    console.error('Reverse geocoding error:', error);
    // Fallback: return formatted coordinates
    return `Location (${parseFloat(lat).toFixed(4)}, ${parseFloat(lon).toFixed(4)})`;
  }
};

/**
 * Detect user location and return formatted location object
 */
export const detectUserLocation = async () => {
  try {
    // Get coordinates
    const coords = await getCurrentLocation();
    console.log('📍 Coordinates detected:', { lat: coords.lat, lon: coords.lon, accuracy: coords.accuracy });
    
    // Get location name
    const locationName = await reverseGeocode(coords.lat, coords.lon);
    console.log('📍 Location name resolved:', locationName);
    
    const detectedLocation = {
      lat: coords.lat,
      lon: coords.lon,
      name: locationName
    };
    
    console.log('✅ Final detected location:', detectedLocation);
    return detectedLocation;
  } catch (error) {
    console.error('❌ Location detection error:', error.message);
    console.log('⚠️ Using default location: Gurugram, Haryana');
    // Return default location
    return {
      lat: '28.465204',
      lon: '77.06159',
      name: 'Gurugram, Haryana'
    };
  }
};

const locationService = {
  getCurrentLocation,
  reverseGeocode,
  detectUserLocation
};

export default locationService;

