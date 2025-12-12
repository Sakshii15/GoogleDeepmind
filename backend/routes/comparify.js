const express = require('express');
const router = express.Router();
const comparifyService = require('../services/comparifyService');
const compareService = require('../services/compareService');

/**
 * GET /api/comparify/search
 * Search across all platforms using Comparify's real API
 */
router.get('/search', async (req, res, next) => {
  try {
    const { q, lat, lon } = req.query;
    
    if (!q) {
      return res.status(400).json({ error: 'Search query is required' });
    }

    // Fetch from all platforms in parallel using Comparify API
    const [blinkitResults, instamartResults, zeptoResults, bigbasketResults] = await Promise.allSettled([
      comparifyService.searchProductsForPlatform(q, 'blinkit', lat, lon),
      comparifyService.searchProductsForPlatform(q, 'instamart', lat, lon),
      comparifyService.searchProductsForPlatform(q, 'zepto', lat, lon),
      comparifyService.searchProductsForPlatform(q, 'bigbasket', lat, lon)
    ]);

    const comparison = {
      query: q,
      location: { lat, lon },
      timestamp: new Date().toISOString(),
      platforms: {
        blinkit: compareService.extractResults(blinkitResults),
        instamart: compareService.extractResults(instamartResults),
        zepto: compareService.extractResults(zeptoResults),
        bigbasket: compareService.extractResults(bigbasketResults)
      }
    };

    // Use existing compare service logic
    comparison.groupedProducts = compareService.groupSimilarProducts(comparison.platforms);
    comparison.savings = compareService.calculateSavings(comparison.groupedProducts);

    res.json(comparison);
  } catch (error) {
    next(error);
  }
});

module.exports = router;

