import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000/api';

const api = {
  /**
   * Compare products across all platforms
   */
  async compareProducts(query, lat, lon) {
    try {
      const response = await axios.get(`${API_BASE_URL}/compare/search`, {
        params: { q: query, lat, lon }
      });
      return response.data;
    } catch (error) {
      console.error('API Error:', error);
      throw new Error(error.response?.data?.error || 'Failed to fetch comparison data');
    }
  },

  /**
   * Search Blinkit products
   */
  async searchBlinkit(query, lat, lon) {
    try {
      const response = await axios.get(`${API_BASE_URL}/blinkit/search`, {
        params: { q: query, lat, lon }
      });
      return response.data;
    } catch (error) {
      console.error('Blinkit API Error:', error);
      throw error;
    }
  },

  /**
   * Search Instamart products
   */
  async searchInstamart(query, lat, lon) {
    try {
      const response = await axios.get(`${API_BASE_URL}/instamart/search`, {
        params: { q: query, lat, lon }
      });
      return response.data;
    } catch (error) {
      console.error('Instamart API Error:', error);
      throw error;
    }
  },

  /**
   * Search Zepto products
   */
  async searchZepto(query, lat, lon) {
    try {
      const response = await axios.get(`${API_BASE_URL}/zepto/search`, {
        params: { q: query, lat, lon }
      });
      return response.data;
    } catch (error) {
      console.error('Zepto API Error:', error);
      throw error;
    }
  },

  /**
   * Compare cart across all platforms
   */
  async compareCart(items, lat, lon) {
    try {
      const response = await axios.post(`${API_BASE_URL}/cart/compare`, {
        items,
        lat,
        lon
      });
      return response.data;
    } catch (error) {
      console.error('Cart Comparison API Error:', error);
      throw new Error(error.response?.data?.error || 'Failed to compare cart');
    }
  }
};

export default api;

