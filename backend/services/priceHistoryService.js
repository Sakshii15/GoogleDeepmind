const fs = require('fs');
const path = require('path');

class PriceHistoryService {
  constructor() {
    this.historyFile = path.join(__dirname, '../data/priceHistory.json');
    this.loadHistory();
  }
  
  /**
   * Load price history from file
   */
  loadHistory() {
    try {
      if (fs.existsSync(this.historyFile)) {
        const data = fs.readFileSync(this.historyFile, 'utf8');
        this.history = JSON.parse(data);
      } else {
        this.history = {};
      }
    } catch (error) {
      console.error('[Price History] Error loading history:', error);
      this.history = {};
    }
  }
  
  /**
   * Save price history to file
   */
  saveHistory() {
    try {
      const dir = path.dirname(this.historyFile);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      fs.writeFileSync(this.historyFile, JSON.stringify(this.history, null, 2));
    } catch (error) {
      console.error('[Price History] Error saving history:', error);
    }
  }
  
  /**
   * Record price for a product
   */
  recordPrice(productName, brand, platform, price) {
    const key = `${productName}_${brand}_${platform}`.toLowerCase().replace(/\s+/g, '_');
    
    if (!this.history[key]) {
      this.history[key] = {
        productName,
        brand,
        platform,
        prices: []
      };
    }
    
    const today = new Date().toISOString().split('T')[0];
    const existingToday = this.history[key].prices.find(p => p.date === today);
    
    if (existingToday) {
      existingToday.price = price;
    } else {
      this.history[key].prices.push({
        date: today,
        price: price
      });
      
      // Keep only last 30 days
      if (this.history[key].prices.length > 30) {
        this.history[key].prices = this.history[key].prices.slice(-30);
      }
    }
    
    this.saveHistory();
  }
  
  /**
   * Get price history for a product
   */
  getPriceHistory(productName, brand, platform) {
    const key = `${productName}_${brand}_${platform}`.toLowerCase().replace(/\s+/g, '_');
    return this.history[key] || null;
  }
  
  /**
   * Analyze price trend
   */
  analyzeTrend(productName, brand, platform) {
    const history = this.getPriceHistory(productName, brand, platform);
    
    if (!history || history.prices.length < 2) {
      return {
        trend: 'insufficient_data',
        recommendation: 'Not enough data to analyze',
        priceChange: 0
      };
    }
    
    const prices = history.prices.sort((a, b) => new Date(a.date) - new Date(b.date));
    const oldestPrice = prices[0].price;
    const latestPrice = prices[prices.length - 1].price;
    const priceChange = ((latestPrice - oldestPrice) / oldestPrice) * 100;
    
    // Calculate trend
    let trend = 'stable';
    let recommendation = 'Price is stable';
    
    if (priceChange > 5) {
      trend = 'increasing';
      recommendation = 'Price is rising - consider buying from another platform';
    } else if (priceChange < -5) {
      trend = 'decreasing';
      recommendation = 'Price is falling - good time to buy!';
    }
    
    // Check if at lowest in 30 days
    const allPrices = prices.map(p => p.price);
    const lowestPrice = Math.min(...allPrices);
    const isAtLowest = Math.abs(latestPrice - lowestPrice) < 0.01;
    
    if (isAtLowest) {
      recommendation = '🔥 Lowest price in 30 days - Buy now!';
    }
    
    return {
      trend,
      recommendation,
      priceChange: priceChange.toFixed(1),
      lowestPrice,
      highestPrice: Math.max(...allPrices),
      currentPrice: latestPrice,
      isAtLowest,
      history: prices
    };
  }
  
  /**
   * Generate mock historical data for demo (7-30 days)
   */
  generateMockHistory(productName, brand, platform, currentPrice) {
    const key = `${productName}_${brand}_${platform}`.toLowerCase().replace(/\s+/g, '_');
    
    if (this.history[key] && this.history[key].prices.length >= 7) {
      return; // Already has history
    }
    
    const prices = [];
    const basePrice = currentPrice;
    const days = 14; // Generate 14 days of history
    
    for (let i = days; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      
      // Add some variation (±10%)
      const variation = (Math.random() - 0.5) * 0.2 * basePrice;
      const price = Math.max(basePrice + variation, basePrice * 0.9);
      
      prices.push({
        date: dateStr,
        price: Math.round(price * 2) / 2 // Round to .5
      });
    }
    
    this.history[key] = {
      productName,
      brand,
      platform,
      prices
    };
    
    this.saveHistory();
  }
}

module.exports = new PriceHistoryService();



