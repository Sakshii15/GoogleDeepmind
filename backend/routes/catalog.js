const express = require('express');
const router = express.Router();
const { getAllCategories, searchProducts } = require('../services/dynamicPriceService');

/**
 * GET /api/catalog/categories
 * Get all available product categories
 */
router.get('/categories', async (req, res) => {
  try {
    const categories = getAllCategories();
    res.json({
      success: true,
      count: categories.length,
      categories: categories
    });
  } catch (error) {
    console.error('[Catalog] Error fetching categories:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch categories'
    });
  }
});

/**
 * GET /api/catalog/search?q=query
 * Search products across all categories
 */
router.get('/search', async (req, res) => {
  try {
    const { q } = req.query;
    
    if (!q) {
      return res.status(400).json({
        success: false,
        error: 'Query parameter "q" is required'
      });
    }
    
    const results = searchProducts(q);
    
    res.json({
      success: true,
      query: q,
      count: results.length,
      results: results
    });
  } catch (error) {
    console.error('[Catalog] Error searching products:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to search products'
    });
  }
});

/**
 * GET /api/catalog/suggestions?q=query
 * Get product suggestions for autocomplete
 */
router.get('/suggestions', async (req, res) => {
  try {
    const { q } = req.query;
    
    if (!q) {
      return res.status(400).json({
        success: false,
        error: 'Query parameter "q" is required'
      });
    }
    
    const results = searchProducts(q);
    
    // Return only top 10 suggestions with minimal data
    const suggestions = results.slice(0, 10).map(product => ({
      name: product.name,
      brand: product.brand,
      category: product.category
    }));
    
    res.json({
      success: true,
      query: q,
      suggestions: suggestions
    });
  } catch (error) {
    console.error('[Catalog] Error fetching suggestions:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch suggestions'
    });
  }
});

module.exports = router;



