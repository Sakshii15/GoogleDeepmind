const express = require('express');
const router = express.Router();
const blinkitService = require('../services/blinkitService');

/**
 * GET /api/blinkit/search
 * Search products on Blinkit
 * Query params: q (search query), lat, lon
 */
router.get('/search', async (req, res, next) => {
  try {
    const { q, lat, lon } = req.query;
    
    if (!q) {
      return res.status(400).json({ error: 'Search query is required' });
    }

    const results = await blinkitService.searchProducts(q, lat, lon);
    res.json(results);
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/blinkit/category
 * Get products by category
 * Query params: l0_cat, l1_cat, lat, lon
 */
router.get('/category', async (req, res, next) => {
  try {
    const { l0_cat, l1_cat, lat, lon } = req.query;
    
    if (!l0_cat || !l1_cat) {
      return res.status(400).json({ error: 'Category parameters are required' });
    }

    const results = await blinkitService.getCategoryProducts(l0_cat, l1_cat, lat, lon);
    res.json(results);
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/blinkit/product/:id
 * Get product details
 */
router.get('/product/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { lat, lon } = req.query;
    
    const product = await blinkitService.getProductDetails(id, lat, lon);
    res.json(product);
  } catch (error) {
    next(error);
  }
});

module.exports = router;



