const cache = require('../cache');
const { generatePlatformProducts } = require('./dynamicPriceService');

const CACHE_KEY_PREFIX = 'blinkit_';
const CACHE_TTL = 180; // 3 minutes - shorter cache for more real-time feel

/**
 * Search products on Blinkit
 * Now uses dynamic price generation from comprehensive product catalog
 */
async function searchProducts(query, lat, lon) {
  try {
    const cacheKey = `${CACHE_KEY_PREFIX}${query}_${lat}_${lon}`;
    const cachedData = cache.get(cacheKey);

    if (cachedData) {
      console.log(`[Blinkit] Cache hit for query: ${query}`);
      return cachedData;
    }

    console.log(`[Blinkit] Fetching products for query: ${query}`);
    
    // Generate products dynamically from catalog (with AI fallback)
    const products = await generatePlatformProducts(query, 'blinkit');
    
    if (!products || products.length === 0) {
      console.log(`[Blinkit] No products found for query: ${query}`);
      return [];
    }

    // Cache the results
    cache.set(cacheKey, products, CACHE_TTL);

    return products;
  } catch (error) {
    console.error('[Blinkit] Error fetching products:', error.message);
    throw error;
  }
}

/**
 * Get product details by ID
 */
async function getProductDetails(productId) {
  try {
    console.log(`[Blinkit] Fetching details for product: ${productId}`);
    
    // In a real implementation, this would fetch from Blinkit's API
    // For now, return mock data
    return {
      id: productId,
      name: 'Product Name',
      description: 'Product description',
      price: 99.99,
      inStock: true
    };
  } catch (error) {
    console.error('[Blinkit] Error fetching product details:', error.message);
    throw error;
  }
}

module.exports = {
  searchProducts,
  getProductDetails
};
