const express = require('express');
const router = express.Router();
const priceTrackingService = require('../services/priceTrackingService');

/**
 * POST /api/tracking/track
 * Add item to price tracking
 */
router.post('/track', async (req, res, next) => {
  try {
    const { userId, productName, brand, platform, targetPrice, currentPrice } = req.body;
    
    if (!userId || !productName || !brand || !platform || !targetPrice) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const result = priceTrackingService.trackItem(
      userId, 
      productName, 
      brand, 
      platform, 
      targetPrice, 
      currentPrice
    );
    
    res.json(result);
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/tracking/items/:userId
 * Get tracked items for user
 */
router.get('/items/:userId', async (req, res, next) => {
  try {
    const { userId } = req.params;
    const items = priceTrackingService.getTrackedItems(userId);
    res.json({ items });
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/tracking/notifications/:userId
 * Get price drop notifications
 */
router.get('/notifications/:userId', async (req, res, next) => {
  try {
    const { userId } = req.params;
    const notifications = priceTrackingService.getNotifications(userId);
    res.json({ notifications });
  } catch (error) {
    next(error);
  }
});

/**
 * DELETE /api/tracking/remove
 * Remove item from tracking
 */
router.delete('/remove', async (req, res, next) => {
  try {
    const { userId, productName, brand, platform } = req.body;
    
    if (!userId || !productName || !brand || !platform) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const result = priceTrackingService.removeTrackedItem(
      userId, 
      productName, 
      brand, 
      platform
    );
    
    res.json(result);
  } catch (error) {
    next(error);
  }
});

module.exports = router;



