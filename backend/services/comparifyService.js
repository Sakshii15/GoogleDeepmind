const axios = require('axios');
const crypto = require('crypto');
const cache = require('../cache');

const COMPARIFY_BASE_URL = 'https://api.comparify.pro/api/';

class ComparifyService {
  constructor() {
    this.defaultLat = process.env.DEFAULT_LAT || '28.465204';
    this.defaultLon = process.env.DEFAULT_LON || '77.06159';
    // Default store IDs for different platforms (these would need to be location-specific)
    this.storeIds = {
      blinkit: process.env.BLINKIT_STORE_ID || '1403977',
      instamart: process.env.INSTAMART_STORE_ID || '1403977',
      zepto: process.env.ZEPTO_STORE_ID || '1403977',
      bigbasket: process.env.BIGBASKET_STORE_ID || '1403977'
    };
  }

  /**
   * Generate signature and timestamp for Comparify API
   */
  generateAuthHeaders() {
    const timestamp = Math.floor(Date.now() / 1000);
    
    // Note: The actual signature algorithm would need to be reverse-engineered
    // This is a placeholder that generates a hash
    const signature = crypto
      .createHash('sha256')
      .update(`${timestamp}${process.env.COMPARIFY_SECRET || 'secret'}`)
      .digest('hex');
    
    return {
      'x-timestamp': timestamp.toString(),
      'x-signature': signature,
      'x-web': 'true'
    };
  }

  /**
   * Get headers for Comparify API
   */
  getHeaders() {
    return {
      'accept': '*/*',
      'accept-language': 'en-IN,en-GB;q=0.9,en-US;q=0.8,en;q=0.7,hi;q=0.6',
      'content-type': 'application/json',
      'origin': 'https://comparify.pro',
      'referer': 'https://comparify.pro/',
      'sec-fetch-dest': 'empty',
      'sec-fetch-mode': 'cors',
      'sec-fetch-site': 'same-site',
      'user-agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36',
      ...this.generateAuthHeaders()
    };
  }

  /**
   * Search products from Comparify API for a specific platform
   */
  async searchProductsForPlatform(query, platform, lat, lon) {
    const cacheKey = `comparify_${platform}_${query}_${lat}_${lon}`;
    const cached = cache.get(cacheKey);
    
    if (cached) {
      return { ...cached, fromCache: true };
    }

    try {
      const storeId = this.storeIds[platform];
      const userLocation = JSON.stringify({
        lat: parseFloat(lat || this.defaultLat),
        lng: parseFloat(lon || this.defaultLon)
      });

      const url = `${COMPARIFY_BASE_URL}?productSuggestions&query=${encodeURIComponent(query)}&storeId=${storeId}&userLocation=${encodeURIComponent(userLocation)}`;

      console.log(`Fetching from Comparify for ${platform}: ${url}`);

      const response = await axios.get(url, {
        headers: this.getHeaders(),
        timeout: 10000
      });

      const products = this.normalizeProducts(response.data, platform);
      cache.set(cacheKey, products);
      
      return products;
    } catch (error) {
      console.error(`Comparify API error for ${platform}:`, error.message);
      
      // Return empty results instead of mock data
      return {
        platform: platform,
        count: 0,
        products: [],
        available: false,
        error: error.message
      };
    }
  }

  /**
   * Normalize Comparify response to standard format
   */
  normalizeProducts(data, platform) {
    const products = [];
    
    try {
      // Parse Comparify's response structure
      // This would need to be adjusted based on actual response format
      if (data && data.products && Array.isArray(data.products)) {
        data.products.forEach(item => {
          products.push({
            id: item.id || item.productId,
            name: item.name || item.productName,
            brand: item.brand || '',
            price: parseFloat(item.price || item.sellingPrice),
            mrp: parseFloat(item.mrp || item.originalPrice),
            discount: item.discount || this.calculateDiscount(item.price, item.mrp),
            unit: item.unit || item.packSize || '',
            image: item.image || item.imageUrl || '',
            inStock: item.inStock !== false,
            inventory: item.inventory || 0,
            platform: platform,
            deliveryTime: this.getDeliveryTime(platform)
          });
        });
      }
    } catch (error) {
      console.error('Error normalizing Comparify data:', error);
    }

    return {
      platform: platform,
      count: products.length,
      products: products,
      available: products.length > 0
    };
  }

  calculateDiscount(price, mrp) {
    if (!mrp || mrp === price) return '0%';
    const discount = ((mrp - price) / mrp * 100).toFixed(0);
    return `${discount}%`;
  }

  getDeliveryTime(platform) {
    const deliveryTimes = {
      blinkit: '10-15 mins',
      instamart: '15-20 mins',
      zepto: '8-12 mins',
      bigbasket: '1-2 hours'
    };
    return deliveryTimes[platform] || '30 mins';
  }
}

module.exports = new ComparifyService();



