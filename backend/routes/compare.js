const express = require('express');
const router = express.Router();
const compareService = require('../services/compareService');

/**
 * GET /api/compare/search
 * Compare prices across all platforms
 * Query params: q (search query), lat, lon
 */
router.get('/search', async (req, res, next) => {
  try {
    const { q, lat, lon } = req.query;
    
    if (!q) {
      return res.status(400).json({ error: 'Search query is required' });
    }

    const comparison = await compareService.compareProducts(q, lat, lon);
    res.json(comparison);
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/compare/analytics
 * Get price analytics and savings
 */
router.get('/analytics', async (req, res, next) => {
  try {
    const { products } = req.query;
    
    if (!products) {
      return res.status(400).json({ error: 'Products data is required' });
    }

    const analytics = compareService.calculateSavings(JSON.parse(products));
    res.json(analytics);
  } catch (error) {
    next(error);
  }
});

module.exports = router;



