const fs = require('fs');
const path = require('path');

class PriceTrackingService {
  constructor() {
    this.trackingFile = path.join(__dirname, '../data/priceTracking.json');
    this.load();
  }
  
  /**
   * Load tracked items
   */
  load() {
    try {
      if (fs.existsSync(this.trackingFile)) {
        const data = fs.readFileSync(this.trackingFile, 'utf8');
        this.tracked = JSON.parse(data);
      } else {
        this.tracked = [];
      }
    } catch (error) {
      console.error('[Price Tracking] Error loading:', error);
      this.tracked = [];
    }
  }
  
  /**
   * Save tracked items
   */
  save() {
    try {
      const dir = path.dirname(this.trackingFile);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      fs.writeFileSync(this.trackingFile, JSON.stringify(this.tracked, null, 2));
    } catch (error) {
      console.error('[Price Tracking] Error saving:', error);
    }
  }
  
  /**
   * Add item to track
   */
  trackItem(userId, productName, brand, platform, targetPrice, currentPrice) {
    const id = `${userId}_${productName}_${brand}_${platform}`.toLowerCase().replace(/\s+/g, '_');
    
    const existing = this.tracked.find(item => item.id === id);
    
    if (existing) {
      existing.targetPrice = targetPrice;
      existing.lastPrice = currentPrice;
      existing.lastChecked = new Date().toISOString();
    } else {
      this.tracked.push({
        id,
        userId,
        productName,
        brand,
        platform,
        targetPrice,
        initialPrice: currentPrice,
        lastPrice: currentPrice,
        addedAt: new Date().toISOString(),
        lastChecked: new Date().toISOString(),
        notified: false
      });
    }
    
    this.save();
    return { success: true, message: 'Item added to price tracking' };
  }
  
  /**
   * Get tracked items for user
   */
  getTrackedItems(userId) {
    return this.tracked.filter(item => item.userId === userId);
  }
  
  /**
   * Check for price drops
   */
  checkPriceDrops(userId, productName, brand, platform, currentPrice) {
    const id = `${userId}_${productName}_${brand}_${platform}`.toLowerCase().replace(/\s+/g, '_');
    const item = this.tracked.find(t => t.id === id);
    
    if (!item) return null;
    
    const priceDrop = item.lastPrice - currentPrice;
    const dropPercentage = (priceDrop / item.lastPrice) * 100;
    
    // Update last price
    item.lastPrice = currentPrice;
    item.lastChecked = new Date().toISOString();
    
    // Check if target price reached
    if (currentPrice <= item.targetPrice && !item.notified) {
      item.notified = true;
      this.save();
      
      return {
        type: 'target_reached',
        message: `🎉 Price drop alert! ${productName} is now ₹${currentPrice} (Target: ₹${item.targetPrice})`,
        product: productName,
        brand,
        platform,
        currentPrice,
        targetPrice: item.targetPrice,
        savings: (item.initialPrice - currentPrice).toFixed(2)
      };
    }
    
    // Check for significant drop (>10%)
    if (dropPercentage >= 10) {
      return {
        type: 'significant_drop',
        message: `💰 ${productName} dropped by ₹${priceDrop.toFixed(2)} (${dropPercentage.toFixed(1)}%)`,
        product: productName,
        brand,
        platform,
        currentPrice,
        previousPrice: item.lastPrice + priceDrop,
        dropAmount: priceDrop.toFixed(2),
        dropPercentage: dropPercentage.toFixed(1)
      };
    }
    
    this.save();
    return null;
  }
  
  /**
   * Remove tracked item
   */
  removeTrackedItem(userId, productName, brand, platform) {
    const id = `${userId}_${productName}_${brand}_${platform}`.toLowerCase().replace(/\s+/g, '_');
    this.tracked = this.tracked.filter(item => item.id !== id);
    this.save();
    return { success: true, message: 'Item removed from tracking' };
  }
  
  /**
   * Get price drop notifications for user
   */
  getNotifications(userId) {
    const notifications = [];
    const userItems = this.getTrackedItems(userId);
    
    userItems.forEach(item => {
      if (item.lastPrice < item.initialPrice * 0.9) { // 10% drop
        const dropPercentage = ((item.initialPrice - item.lastPrice) / item.initialPrice) * 100;
        
        notifications.push({
          id: item.id,
          type: 'price_drop',
          product: item.productName,
          brand: item.brand,
          platform: item.platform,
          message: `${item.productName} dropped from ₹${item.initialPrice} to ₹${item.lastPrice}`,
          savings: (item.initialPrice - item.lastPrice).toFixed(2),
          dropPercentage: dropPercentage.toFixed(1),
          timestamp: item.lastChecked
        });
      }
      
      if (item.lastPrice <= item.targetPrice && !item.notified) {
        notifications.push({
          id: item.id,
          type: 'target_reached',
          product: item.productName,
          brand: item.brand,
          platform: item.platform,
          message: `🎉 ${item.productName} reached your target price of ₹${item.targetPrice}!`,
          currentPrice: item.lastPrice,
          targetPrice: item.targetPrice,
          timestamp: item.lastChecked
        });
      }
    });
    
    return notifications;
  }
}

module.exports = new PriceTrackingService();



