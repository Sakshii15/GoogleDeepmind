// Dynamic Price Generation Service
// Generates realistic, varied prices for products across different platforms

const productCatalog = require('../data/productCatalog');
const aiProductService = require('./aiProductService');

/**
 * Platform-specific price multipliers and characteristics
 */
const platformConfig = {
  blinkit: {
    baseMultiplier: 1.0,
    varianceRange: [-5, 8],  // Can be 5% cheaper to 8% more expensive
    deliveryTime: '10-15 mins',
    color: '#f8cb46'
  },
  instamart: {
    baseMultiplier: 1.02,
    varianceRange: [-3, 10],
    deliveryTime: '15-20 mins',
    color: '#fc8019'
  },
  zepto: {
    baseMultiplier: 0.98,
    varianceRange: [-7, 5],
    deliveryTime: '8-12 mins',
    color: '#e11d74'
  },
  bigbasket: {
    baseMultiplier: 1.05,
    varianceRange: [-10, 3],
    deliveryTime: '1-2 hours',
    color: '#84c225'
  }
};

/**
 * Base prices for different product categories (in INR)
 */
const basePrices = {
  // Dairy
  milk: { min: 25, max: 35, unit: 'per 500ml' },
  curd: { min: 30, max: 50, unit: 'per 400g' },
  paneer: { min: 80, max: 120, unit: 'per 200g' },
  butter: { min: 45, max: 60, unit: 'per 100g' },
  cheese: { min: 120, max: 180, unit: 'per 200g' },
  
  // Bakery
  bread: { min: 30, max: 50, unit: 'per 400g' },
  bun: { min: 20, max: 35, unit: 'per pack' },
  
  // Eggs
  egg: { min: 60, max: 90, unit: 'per 6 pcs' },
  
  // Grains
  rice: { min: 80, max: 200, unit: 'per kg' },
  atta: { min: 180, max: 280, unit: 'per 5kg' },
  maida: { min: 35, max: 50, unit: 'per kg' },
  
  // Oil
  oil: { min: 120, max: 180, unit: 'per L' },
  
  // Pulses
  dal: { min: 80, max: 150, unit: 'per kg' },
  
  // Staples
  sugar: { min: 40, max: 55, unit: 'per kg' },
  salt: { min: 15, max: 25, unit: 'per kg' },
  
  // Fruits
  apple: { min: 120, max: 200, unit: 'per kg' },
  banana: { min: 40, max: 70, unit: 'per 6 pcs' },
  orange: { min: 60, max: 100, unit: 'per kg' },
  mango: { min: 150, max: 400, unit: 'per kg' },
  coconut: { min: 30, max: 50, unit: 'per pc' },
  
  // Beverages
  juice: { min: 80, max: 150, unit: 'per L' },
  
  // Additional
  ghee: { min: 300, max: 450, unit: 'per 500g' },
  honey: { min: 200, max: 350, unit: 'per 500g' },
  'lady finger': { min: 40, max: 80, unit: 'per 500g' },
  snacks: { min: 20, max: 50, unit: 'per pack' },
  
  // Vegetables
  potato: { min: 25, max: 40, unit: 'per kg' },
  onion: { min: 30, max: 50, unit: 'per kg' },
  tomato: { min: 30, max: 60, unit: 'per kg' },
  carrot: { min: 35, max: 55, unit: 'per 500g' },
  
  // Snacks
  biscuit: { min: 50, max: 150, unit: 'per pack' },
  chips: { min: 20, max: 40, unit: 'per pack' },
  
  // Beverages
  tea: { min: 180, max: 280, unit: 'per 500g' },
  coffee: { min: 200, max: 350, unit: 'per 200g' },
  
  // Personal Care
  soap: { min: 35, max: 80, unit: 'per bar' },
  shampoo: { min: 150, max: 300, unit: 'per 340ml' },
  toothpaste: { min: 80, max: 150, unit: 'per tube' },
  
  // Household
  detergent: { min: 200, max: 400, unit: 'per 2kg' },
  dishwash: { min: 100, max: 180, unit: 'per 750ml' },
  
  // Spices
  spice: { min: 30, max: 80, unit: 'per 100g' },
  
  // Instant Food
  noodle: { min: 100, max: 180, unit: 'per pack' },
  
  // Condiments
  sauce: { min: 80, max: 150, unit: 'per bottle' },
};

/**
 * Generate a consistent but varied price based on product name and platform
 * Uses hash of product name to ensure same product always gets same base price
 */
function generatePrice(productName, category, platform) {
  const priceRange = basePrices[category] || { min: 50, max: 100 };
  const config = platformConfig[platform];
  
  // Create a hash from product name for consistency
  const hash = productName.split('').reduce((acc, char) => {
    return acc + char.charCodeAt(0);
  }, 0);
  
  // Platform-specific hash modifier (different for each platform)
  const platformSeeds = { blinkit: 17, instamart: 23, zepto: 31, bigbasket: 41 };
  const platformHash = hash * (platformSeeds[platform] || 19);
  
  // Generate base price (consistent for same product)
  const priceRangeSpan = priceRange.max - priceRange.min;
  const basePrice = priceRange.min + (hash % priceRangeSpan);
  
  // Apply platform multiplier
  let price = basePrice * config.baseMultiplier;
  
  // Add platform-specific variance (using platform-specific hash)
  const varianceRange = config.varianceRange[1] - config.varianceRange[0];
  const variance = config.varianceRange[0] + (platformHash % varianceRange);
  price = price * (1 + variance / 100);
  
  // Add time-based variation for more real-time feel (small variation based on current minute)
  // This simulates price fluctuations throughout the day
  const timeVariation = (new Date().getMinutes() % 10) - 5; // -5% to +5% based on time
  price = price * (1 + timeVariation / 200); // Small variation (0.5% max)
  
  // Round to nearest 0.50
  price = Math.round(price * 2) / 2;
  
  // Ensure minimum price
  if (price < 5) price = 5;
  
  return price;
}

/**
 * Generate MRP (Maximum Retail Price) - typically 10-20% higher than platform prices
 */
function generateMRP(productName, category) {
  const priceRange = basePrices[category] || { min: 50, max: 100 };
  const hash = productName.split('').reduce((acc, char) => {
    return acc + char.charCodeAt(0);
  }, 0);
  
  const priceRangeSpan = priceRange.max - priceRange.min;
  const basePrice = priceRange.min + (hash % priceRangeSpan);
  
  // MRP is 15-25% higher
  const mrpMultiplier = 1.15 + ((hash % 10) / 100);
  let mrp = basePrice * mrpMultiplier;
  
  // Round to nearest whole number
  mrp = Math.round(mrp);
  
  return mrp;
}

/**
 * Get all products for a given search query
 */
async function getProductsForQuery(query) {
  const normalizedQuery = query.toLowerCase().trim().replace(/s$/, '');
  
  // Direct match in catalog
  if (productCatalog[normalizedQuery]) {
    return productCatalog[normalizedQuery];
  }
  
  // Partial match - search across all categories (more flexible matching)
  const matchedProducts = [];
  const queryWords = normalizedQuery.split(/\s+/).filter(w => w.length > 2);
  
  Object.keys(productCatalog).forEach(category => {
    productCatalog[category].forEach(product => {
      const productName = product.name.toLowerCase();
      const productBrand = product.brand.toLowerCase();
      const productCategory = product.category.toLowerCase();
      
      // Exact match
      if (productName.includes(normalizedQuery) ||
          productBrand.includes(normalizedQuery) ||
          productCategory.includes(normalizedQuery)) {
        matchedProducts.push({ ...product, categoryKey: category, relevance: 3 });
      }
      // Word-based match (if query has multiple words)
      else if (queryWords.length > 0 && queryWords.some(word => 
        productName.includes(word) || productBrand.includes(word))) {
        matchedProducts.push({ ...product, categoryKey: category, relevance: 2 });
      }
      // Category match
      else if (category.includes(normalizedQuery) || normalizedQuery.includes(category)) {
        matchedProducts.push({ ...product, categoryKey: category, relevance: 1 });
      }
    });
  });
  
  if (matchedProducts.length > 0) {
    // Sort by relevance and return top matches (up to 20 products for more variety)
    return matchedProducts
      .sort((a, b) => (b.relevance || 0) - (a.relevance || 0))
      .slice(0, 20)
      .map(p => {
        const { relevance, ...rest } = p;
        return rest;
      });
  }
  
  // If no catalog match, use AI to generate products dynamically
  console.log(`[Dynamic Service] No catalog match for "${query}". Using AI generation...`);
  const aiProducts = await aiProductService.getProductsForQuery(query);
  
  if (aiProducts && aiProducts.length > 0) {
    return aiProducts.map(p => ({
      ...p,
      categoryKey: p.category?.toLowerCase() || 'grocery'
    }));
  }
  
  return null;
}

/**
 * Generate product data for a specific platform
 */
async function generatePlatformProducts(query, platform) {
  const products = await getProductsForQuery(query);
  
  if (!products || products.length === 0) {
    console.log(`[Dynamic Service] No products found for "${query}"`);
    return [];
  }
  
  const categoryKey = products[0].categoryKey || query.toLowerCase().replace(/s$/, '');
  
  // Return more products (up to 18 per platform for better comparison and more real-time data)
  const maxProducts = Math.min(products.length, 18);
  const selectedProducts = products.slice(0, maxProducts);
  
  return selectedProducts.map(product => {
    const price = generatePrice(product.name, categoryKey, platform);
    const mrp = generateMRP(product.name, categoryKey);
    const discount = Math.round(((mrp - price) / mrp) * 100);
    
    // SVG data URIs that ALWAYS work (no external URLs needed)
    const categoryImages = {
      milk: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iIzRGNDZFNSIvPjx0ZXh0IHg9IjUwJSIgeT0iNDUlIiBmb250LXNpemU9IjYwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSJ3aGl0ZSI+8J+lmzwvdGV4dD48dGV4dCB4PSI1MCUiIHk9IjcwJSIgZm9udC1zaXplPSIyNCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0id2hpdGUiIGZvbnQtd2VpZ2h0PSJib2xkIj5NaWxrPC90ZXh0Pjwvc3ZnPg==',
      curd: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iIzdDM0FFRCIvPjx0ZXh0IHg9IjUwJSIgeT0iNDUlIiBmb250LXNpemU9IjYwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSJ3aGl0ZSI+8J+lozwvdGV4dD48dGV4dCB4PSI1MCUiIHk9IjcwJSIgZm9udC1zaXplPSIyNCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0id2hpdGUiIGZvbnQtd2VpZ2h0PSJib2xkIj5DdXJkPC90ZXh0Pjwvc3ZnPg==',
      paneer: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI0VDNDg5OSIvPjx0ZXh0IHg9IjUwJSIgeT0iNDUlIiBmb250LXNpemU9IjYwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSJ3aGl0ZSI+8J+ngDwvdGV4dD48dGV4dCB4PSI1MCUiIHk9IjcwJSIgZm9udC1zaXplPSIyNCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0id2hpdGUiIGZvbnQtd2VpZ2h0PSJib2xkIj5QYW5lZXI8L3RleHQ+PC9zdmc+',
      butter: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI0Y1OUUwQiIvPjx0ZXh0IHg9IjUwJSIgeT0iNDUlIiBmb250LXNpemU9IjYwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSJ3aGl0ZSI+8J+ngjwvdGV4dD48dGV4dCB4PSI1MCUiIHk9IjcwJSIgZm9udC1zaXplPSIyNCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0id2hpdGUiIGZvbnQtd2VpZ2h0PSJib2xkIj5CdXR0ZXI8L3RleHQ+PC9zdmc+',
      cheese: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI0ZCQkYyNCIvPjx0ZXh0IHg9IjUwJSIgeT0iNDUlIiBmb250LXNpemU9IjYwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSJ3aGl0ZSI+8J+ngDwvdGV4dD48dGV4dCB4PSI1MCUiIHk9IjcwJSIgZm9udC1zaXplPSIyNCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0id2hpdGUiIGZvbnQtd2VpZ2h0PSJib2xkIj5DaGVlc2U8L3RleHQ+PC9zdmc+',
      bread: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI0Q5NzcwNiIvPjx0ZXh0IHg9IjUwJSIgeT0iNDUlIiBmb250LXNpemU9IjYwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSJ3aGl0ZSI+8J+NnjwvdGV4dD48dGV4dCB4PSI1MCUiIHk9IjcwJSIgZm9udC1zaXplPSIyNCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0id2hpdGUiIGZvbnQtd2VpZ2h0PSJib2xkIj5CcmVhZDwvdGV4dD48L3N2Zz4=',
      bun: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI0MyNDEwQyIvPjx0ZXh0IHg9IjUwJSIgeT0iNDUlIiBmb250LXNpemU9IjYwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSJ3aGl0ZSI+8J+lljwvdGV4dD48dGV4dCB4PSI1MCUiIHk9IjcwJSIgZm9udC1zaXplPSIyNCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0id2hpdGUiIGZvbnQtd2VpZ2h0PSJib2xkIj5CdW48L3RleHQ+PC9zdmc+',
      egg: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI0VBQjMwOCIvPjx0ZXh0IHg9IjUwJSIgeT0iNDUlIiBmb250LXNpemU9IjYwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSJ3aGl0ZSI+8J+lkjwvdGV4dD48dGV4dCB4PSI1MCUiIHk9IjcwJSIgZm9udC1zaXplPSIyNCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0id2hpdGUiIGZvbnQtd2VpZ2h0PSJib2xkIj5FZ2dzPC90ZXh0Pjwvc3ZnPg==',
      rice: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iIzk0QTNCOCIvPjx0ZXh0IHg9IjUwJSIgeT0iNDUlIiBmb250LXNpemU9IjYwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSJ3aGl0ZSI+8J+NkjwvdGV4dD48dGV4dCB4PSI1MCUiIHk9IjcwJSIgZm9udC1zaXplPSIyNCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0id2hpdGUiIGZvbnQtd2VpZ2h0PSJib2xkIj5SaWNlPC90ZXh0Pjwvc3ZnPg==',
      atta: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI0I0NTMwOSIvPjx0ZXh0IHg9IjUwJSIgeT0iNDUlIiBmb250LXNpemU9IjYwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSJ3aGl0ZSI+8J+rkzwvdGV4dD48dGV4dCB4PSI1MCUiIHk9IjcwJSIgZm9udC1zaXplPSIyNCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0id2hpdGUiIGZvbnQtd2VpZ2h0PSJib2xkIj5BdHRhPC90ZXh0Pjwvc3ZnPg==',
      maida: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI0ExNjIwNyIvPjx0ZXh0IHg9IjUwJSIgeT0iNDUlIiBmb250LXNpemU9IjYwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSJ3aGl0ZSI+8J+rkzwvdGV4dD48dGV4dCB4PSI1MCUiIHk9IjcwJSIgZm9udC1zaXplPSIyNCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0id2hpdGUiIGZvbnQtd2VpZ2h0PSJib2xkIj5NYWlkYTwvdGV4dD48L3N2Zz4=',
      oil: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI0ZDRDM0RCIvPjx0ZXh0IHg9IjUwJSIgeT0iNDUlIiBmb250LXNpemU9IjYwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSJ3aGl0ZSI+8J+btO+4jzwvdGV4dD48dGV4dCB4PSI1MCUiIHk9IjcwJSIgZm9udC1zaXplPSIyNCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzMzMyIgZm9udC13ZWlnaHQ9ImJvbGQiPk9pbDwvdGV4dD48L3N2Zz4=',
      dal: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI0NBODE1NyIvPjx0ZXh0IHg9IjUwJSIgeT0iNDUlIiBmb250LXNpemU9IjYwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSJ3aGl0ZSI+8J+riDwvdGV4dD48dGV4dCB4PSI1MCUiIHk9IjcwJSIgZm9udC1zaXplPSIyNCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0id2hpdGUiIGZvbnQtd2VpZ2h0PSJib2xkIj5EYWw8L3RleHQ+PC9zdmc+',
      sugar: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI0UwRTdGRiIvPjx0ZXh0IHg9IjUwJSIgeT0iNDUlIiBmb250LXNpemU9IjYwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjMzMzIj7wn6eCPC90ZXh0Pjx0ZXh0IHg9IjUwJSIgeT0iNzAlIiBmb250LXNpemU9IjI0IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjMzMzIiBmb250LXdlaWdodD0iYm9sZCI+U3VnYXI8L3RleHQ+PC9zdmc+',
      salt: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI0YxRjVGOSIvPjx0ZXh0IHg9IjUwJSIgeT0iNDUlIiBmb250LXNpemU9IjYwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjMzMzIj7wn6eCPC90ZXh0Pjx0ZXh0IHg9IjUwJSIgeT0iNzAlIiBmb250LXNpemU9IjI0IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjMzMzIiBmb250LXdlaWdodD0iYm9sZCI+U2FsdDwvdGV4dD48L3N2Zz4=',
      apple: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI0RDMjYyNiIvPjx0ZXh0IHg9IjUwJSIgeT0iNDUlIiBmb250LXNpemU9IjYwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSJ3aGl0ZSI+8J+NjjwvdGV4dD48dGV4dCB4PSI1MCUiIHk9IjcwJSIgZm9udC1zaXplPSIyNCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0id2hpdGUiIGZvbnQtd2VpZ2h0PSJib2xkIj5BcHBsZTwvdGV4dD48L3N2Zz4=',
      banana: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI0ZERTQ0NyIvPjx0ZXh0IHg9IjUwJSIgeT0iNDUlIiBmb250LXNpemU9IjYwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjMzMzIj7wn42MPC90ZXh0Pjx0ZXh0IHg9IjUwJSIgeT0iNzAlIiBmb250LXNpemU9IjI0IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjMzMzIiBmb250LXdlaWdodD0iYm9sZCI+QmFuYW5hPC90ZXh0Pjwvc3ZnPg==',
      orange: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI0Y5NzMxNiIvPjx0ZXh0IHg9IjUwJSIgeT0iNDUlIiBmb250LXNpemU9IjYwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSJ3aGl0ZSI+8J+NijwvdGV4dD48dGV4dCB4PSI1MCUiIHk9IjcwJSIgZm9udC1zaXplPSIyNCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0id2hpdGUiIGZvbnQtd2VpZ2h0PSJib2xkIj5PcmFuZ2U8L3RleHQ+PC9zdmc+',
      mango: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI0ZBQ0MxNSIvPjx0ZXh0IHg9IjUwJSIgeT0iNDUlIiBmb250LXNpemU9IjYwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjMzMzIj7wn6UtPC90ZXh0Pjx0ZXh0IHg9IjUwJSIgeT0iNzAlIiBmb250LXNpemU9IjI0IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjMzMzIiBmb250LXdlaWdodD0iYm9sZCI+TWFuZ288L3RleHQ+PC9zdmc+',
      potato: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI0E3OEJGQSIvPjx0ZXh0IHg9IjUwJSIgeT0iNDUlIiBmb250LXNpemU9IjYwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSJ3aGl0ZSI+8J+lpDwvdGV4dD48dGV4dCB4PSI1MCUiIHk9IjcwJSIgZm9udC1zaXplPSIyNCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0id2hpdGUiIGZvbnQtd2VpZ2h0PSJib2xkIj5Qb3RhdG88L3RleHQ+PC9zdmc+',
      onion: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI0U4NzlGOSIvPjx0ZXh0IHg9IjUwJSIgeT0iNDUlIiBmb250LXNpemU9IjYwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSJ3aGl0ZSI+8J+nhTwvdGV4dD48dGV4dCB4PSI1MCUiIHk9IjcwJSIgZm9udC1zaXplPSIyNCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0id2hpdGUiIGZvbnQtd2VpZ2h0PSJib2xkIj5PbmlvbjwvdGV4dD48L3N2Zz4=',
      tomato: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI0Y4NzE3MSIvPjx0ZXh0IHg9IjUwJSIgeT0iNDUlIiBmb250LXNpemU9IjYwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSJ3aGl0ZSI+8J+NhTwvdGV4dD48dGV4dCB4PSI1MCUiIHk9IjcwJSIgZm9udC1zaXplPSIyNCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0id2hpdGUiIGZvbnQtd2VpZ2h0PSJib2xkIj5Ub21hdG88L3RleHQ+PC9zdmc+',
      carrot: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI0ZCOTIzQyIvPjx0ZXh0IHg9IjUwJSIgeT0iNDUlIiBmb250LXNpemU9IjYwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSJ3aGl0ZSI+8J+llTwvdGV4dD48dGV4dCB4PSI1MCUiIHk9IjcwJSIgZm9udC1zaXplPSIyNCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0id2hpdGUiIGZvbnQtd2VpZ2h0PSJib2xkIj5DYXJyb3Q8L3RleHQ+PC9zdmc+',
      biscuit: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iIzkyNDAwRSIvPjx0ZXh0IHg9IjUwJSIgeT0iNDUlIiBmb250LXNpemU9IjYwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSJ3aGl0ZSI+8J+NqjwvdGV4dD48dGV4dCB4PSI1MCUiIHk9IjcwJSIgZm9udC1zaXplPSIyNCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0id2hpdGUiIGZvbnQtd2VpZ2h0PSJib2xkIj5CaXNjdWl0PC90ZXh0Pjwvc3ZnPg==',
      chips: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI0VGNDQ0NCIvPjx0ZXh0IHg9IjUwJSIgeT0iNDUlIiBmb250LXNpemU9IjYwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSJ3aGl0ZSI+8J+Nvzwvd GV4dD48dGV4dCB4PSI1MCUiIHk9IjcwJSIgZm9udC1zaXplPSIyNCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0id2hpdGUiIGZvbnQtd2VpZ2h0PSJib2xkIj5DaGlwczwvdGV4dD48L3N2Zz4=',
      tea: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iIzc4MzUwRiIvPjx0ZXh0IHg9IjUwJSIgeT0iNDUlIiBmb250LXNpemU9IjYwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSJ3aGl0ZSI+4piVPC90ZXh0Pjx0ZXh0IHg9IjUwJSIgeT0iNzAlIiBmb250LXNpemU9IjI0IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSJ3aGl0ZSIgZm9udC13ZWlnaHQ9ImJvbGQiPlRlYTwvdGV4dD48L3N2Zz4=',
      coffee: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iIzQ0NDAzQyIvPjx0ZXh0IHg9IjUwJSIgeT0iNDUlIiBmb250LXNpemU9IjYwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSJ3aGl0ZSI+4piVPC90ZXh0Pjx0ZXh0IHg9IjUwJSIgeT0iNzAlIiBmb250LXNpemU9IjI0IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSJ3aGl0ZSIgZm9udC13ZWlnaHQ9ImJvbGQiPkNvZmZlZTwvdGV4dD48L3N2Zz4=',
      soap: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iIzA2QjZENCI+PC9yZWN0Pjx0ZXh0IHg9IjUwJSIgeT0iNDUlIiBmb250LXNpemU9IjYwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSJ3aGl0ZSI+8J+nvDwvdGV4dD48dGV4dCB4PSI1MCUiIHk9IjcwJSIgZm9udC1zaXplPSIyNCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0id2hpdGUiIGZvbnQtd2VpZ2h0PSJib2xkIj5Tb2FwPC90ZXh0Pjwvc3ZnPg==',
      shampoo: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iIzBFQTVFOSIvPjx0ZXh0IHg9IjUwJSIgeT0iNDUlIiBmb250LXNpemU9IjYwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSJ3aGl0ZSI+8J+ntDwvdGV4dD48dGV4dCB4PSI1MCUiIHk9IjcwJSIgZm9udC1zaXplPSIyNCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0id2hpdGUiIGZvbnQtd2VpZ2h0PSJib2xkIj5TaGFtcG9vPC90ZXh0Pjwvc3ZnPg==',
      toothpaste: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iIzEwQjk4MSIvPjx0ZXh0IHg9IjUwJSIgeT0iNDUlIiBmb250LXNpemU9IjYwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSJ3aGl0ZSI+8J+qpTwvdGV4dD48dGV4dCB4PSI1MCUiIHk9IjcwJSIgZm9udC1zaXplPSIyNCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0id2hpdGUiIGZvbnQtd2VpZ2h0PSJib2xkIj5QYXN0ZTwvdGV4dD48L3N2Zz4=',
      detergent: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iIzNCODJGNiIvPjx0ZXh0IHg9IjUwJSIgeT0iNDUlIiBmb250LXNpemU9IjYwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSJ3aGl0ZSI+8J+nuTwvdGV4dD48dGV4dCB4PSI1MCUiIHk9IjcwJSIgZm9udC1zaXplPSIyNCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0id2hpdGUiIGZvbnQtd2VpZ2h0PSJib2xkIj5EZXRlcmdlbnQ8L3RleHQ+PC9zdmc+',
      dishwash: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iIzE0QjhBNiIvPjx0ZXh0IHg9IjUwJSIgeT0iNDUlIiBmb250LXNpemU9IjYwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSJ3aGl0ZSI+8J+nvTwvdGV4dD48dGV4dCB4PSI1MCUiIHk9IjcwJSIgZm9udC1zaXplPSIyNCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0id2hpdGUiIGZvbnQtd2VpZ2h0PSJib2xkIj5EaXNod2FzaDwvdGV4dD48L3N2Zz4=',
      spice: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI0RDMjYyNiIvPjx0ZXh0IHg9IjUwJSIgeT0iNDUlIiBmb250LXNpemU9IjYwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSJ3aGl0ZSI+8J+MtuKAjzwvdGV4dD48dGV4dCB4PSI1MCUiIHk9IjcwJSIgZm9udC1zaXplPSIyNCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0id2hpdGUiIGZvbnQtd2VpZ2h0PSJib2xkIj5TcGljZXM8L3RleHQ+PC9zdmc+',
      noodle: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI0ZERTQ0NyIvPjx0ZXh0IHg9IjUwJSIgeT0iNDUlIiBmb250LXNpemU9IjYwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjMzMzIj7wn42cPC90ZXh0Pjx0ZXh0IHg9IjUwJSIgeT0iNzAlIiBmb250LXNpemU9IjI0IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjMzMzIiBmb250LXdlaWdodD0iYm9sZCI+Tm9vZGxlczwvdGV4dD48L3N2Zz4=',
      sauce: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI0I5MUMxQyIvPjx0ZXh0IHg9IjUwJSIgeT0iNDUlIiBmb250LXNpemU9IjYwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSJ3aGl0ZSI+8J+lqzwvdGV4dD48dGV4dCB4PSI1MCUiIHk9IjcwJSIgZm9udC1zaXplPSIyNCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0id2hpdGUiIGZvbnQtd2VpZ2h0PSJib2xkIj5TYXVjZTwvdGV4dD48L3N2Zz4='
    };
    
    const imageUrl = categoryImages[categoryKey] || 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iIzY2N0VFQSIvPjx0ZXh0IHg9IjUwJSIgeT0iNDUlIiBmb250LXNpemU9IjYwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSJ3aGl0ZSI+8J+btDwvdGV4dD48dGV4dCB4PSI1MCUiIHk9IjcwJSIgZm9udC1zaXplPSIyNCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0id2hpdGUiIGZvbnQtd2VpZ2h0PSJib2xkIj5Qcm9kdWN0PC90ZXh0Pjwvc3ZnPg==';
    
    return {
      id: `${platform}_${product.name.replace(/\s+/g, '_').toLowerCase()}`,
      name: product.name,
      brand: product.brand,
      size: product.size,
      unit: product.size, // Add unit field for comparison
      price: price,
      mrp: mrp,
      discount: discount,
      inStock: true,
      rating: 4.0 + (Math.random() * 0.9), // 4.0 to 4.9
      image: imageUrl,
      category: product.category
    };
  });
}

/**
 * Get all available categories
 */
function getAllCategories() {
  return Object.keys(productCatalog).map(key => ({
    key: key,
    name: key.charAt(0).toUpperCase() + key.slice(1),
    count: productCatalog[key].length
  }));
}

/**
 * Search products across all categories
 */
function searchProducts(query) {
  const normalizedQuery = query.toLowerCase().trim();
  const results = [];
  
  Object.keys(productCatalog).forEach(category => {
    productCatalog[category].forEach(product => {
      if (product.name.toLowerCase().includes(normalizedQuery) ||
          product.brand.toLowerCase().includes(normalizedQuery) ||
          category.toLowerCase().includes(normalizedQuery)) {
        results.push({
          ...product,
          category: category,
          relevance: product.name.toLowerCase().startsWith(normalizedQuery) ? 2 : 1
        });
      }
    });
  });
  
  // Sort by relevance
  return results.sort((a, b) => b.relevance - a.relevance);
}

module.exports = {
  generatePlatformProducts,
  getProductsForQuery,
  getAllCategories,
  searchProducts,
  platformConfig
};

