const express = require('express');
const router = express.Router();
const cartComparisonService = require('../services/cartComparisonService');

/**
 * POST /api/cart/compare
 * Compare cart totals across all platforms
 * Body: { items: [...], lat, lon }
 */
router.post('/compare', async (req, res, next) => {
  try {
    const { items, lat, lon } = req.body;
    
    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'Cart items are required' });
    }

    const comparison = await cartComparisonService.compareCart(items, lat, lon);
    res.json(comparison);
  } catch (error) {
    next(error);
  }
});

module.exports = router;



