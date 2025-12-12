const express = require('express');
const router = express.Router();
const zeptoService = require('../services/zeptoService');

/**
 * GET /api/zepto/search
 * Search products on Zepto
 */
router.get('/search', async (req, res, next) => {
  try {
    const { q, lat, lon } = req.query;
    
    if (!q) {
      return res.status(400).json({ error: 'Search query is required' });
    }

    const results = await zeptoService.searchProducts(q, lat, lon);
    res.json(results);
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/zepto/product/:id
 * Get product details
 */
router.get('/product/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { lat, lon } = req.query;
    
    const product = await zeptoService.getProductDetails(id, lat, lon);
    res.json(product);
  } catch (error) {
    next(error);
  }
});

module.exports = router;



