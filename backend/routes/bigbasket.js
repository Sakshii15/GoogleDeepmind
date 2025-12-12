const express = require('express');
const router = express.Router();
const bigbasketService = require('../services/bigbasketService');

/**
 * GET /api/bigbasket/search
 * Search products on BigBasket
 */
router.get('/search', async (req, res, next) => {
  try {
    const { q, lat, lon } = req.query;
    
    if (!q) {
      return res.status(400).json({ error: 'Search query is required' });
    }

    const results = await bigbasketService.searchProducts(q, lat, lon);
    res.json(results);
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/bigbasket/product/:id
 * Get product details
 */
router.get('/product/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { lat, lon } = req.query;
    
    const product = await bigbasketService.getProductDetails(id, lat, lon);
    res.json(product);
  } catch (error) {
    next(error);
  }
});

module.exports = router;



