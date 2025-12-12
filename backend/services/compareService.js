const blinkitService = require('./blinkitService');
const instamartService = require('./instamartService');
const zeptoService = require('./zeptoService');
const bigbasketService = require('./bigbasketService');
const alternativesService = require('./alternativesService');
const priceHistoryService = require('./priceHistoryService');
const couponService = require('./couponService');

class CompareService {
  /**
   * Compare products across all platforms
   */
  async compareProducts(query, lat, lon) {
    try {
      // Fetch from all platforms in parallel
      const [blinkitResults, instamartResults, zeptoResults, bigbasketResults] = await Promise.allSettled([
        blinkitService.searchProducts(query, lat, lon),
        instamartService.searchProducts(query, lat, lon),
        zeptoService.searchProducts(query, lat, lon),
        bigbasketService.searchProducts(query, lat, lon)
      ]);

      const comparison = {
        query: query,
        location: { lat, lon },
        timestamp: new Date().toISOString(),
        platforms: {
          blinkit: this.extractResults(blinkitResults),
          instamart: this.extractResults(instamartResults),
          zepto: this.extractResults(zeptoResults),
          bigbasket: this.extractResults(bigbasketResults)
        }
      };

      // Group similar products
      comparison.groupedProducts = this.groupSimilarProducts(comparison.platforms);
      
      // Calculate savings
      comparison.savings = this.calculateSavings(comparison.groupedProducts);
      
      // Add cheaper alternatives for each product (optional - don't fail if this errors)
      try {
        comparison.groupedProducts = await Promise.all(comparison.groupedProducts.map(async (group) => {
          if (group.variants && group.variants.length > 0) {
            try {
              const alternatives = await alternativesService.findAlternatives(
                group.variants[0], 
                query, 
                group.variants[0].platform
              );
              return { ...group, alternatives: alternatives || [] };
            } catch (altError) {
              console.error(`[Compare] Error getting alternatives for ${group.name}:`, altError.message);
              return { ...group, alternatives: [] }; // Return without alternatives if error
            }
          }
          return group;
        }));
      } catch (error) {
        console.error('[Compare] Error processing alternatives:', error.message);
        // Continue without alternatives - don't fail the whole request
        comparison.groupedProducts = comparison.groupedProducts.map(group => ({
          ...group,
          alternatives: []
        }));
      }
      
      // Add price history and trends
      comparison.groupedProducts = comparison.groupedProducts.map(group => {
        if (group.variants && group.variants.length > 0) {
          const variant = group.variants[0];
          
          // Generate/load price history
          priceHistoryService.generateMockHistory(
            variant.name, 
            variant.brand, 
            variant.platform, 
            variant.price
          );
          
          // Record current price
          group.variants.forEach(v => {
            priceHistoryService.recordPrice(v.name, v.brand, v.platform, v.price);
          });
          
          // Analyze trends for each platform
          const trends = {};
          group.variants.forEach(v => {
            trends[v.platform] = priceHistoryService.analyzeTrend(
              v.name, 
              v.brand, 
              v.platform
            );
          });
          
          return { ...group, priceHistory: trends };
        }
        return group;
      });
      
      // Add coupon recommendations
      comparison.coupons = {};
      ['blinkit', 'instamart', 'zepto', 'bigbasket'].forEach(platform => {
        if (comparison.platforms[platform] && comparison.platforms[platform].length > 0) {
          const subtotal = comparison.platforms[platform].reduce((sum, p) => sum + (p.price || 0), 0);
          comparison.coupons[platform] = couponService.getBestCoupon(platform, subtotal);
        }
      });

      return comparison;
    } catch (error) {
      console.error('Compare service error:', error);
      throw error;
    }
  }

  /**
   * Extract results from Promise.allSettled
   */
  extractResults(result) {
    if (result.status === 'fulfilled') {
      const value = result.value;
      // Ensure we always return an array
      if (Array.isArray(value)) {
        return value;
      } else if (value && Array.isArray(value.products)) {
        return value.products;
      } else {
        console.warn('Platform returned non-array value:', value);
        return [];
      }
    } else {
      console.error('Platform error:', result.reason);
      return [];
    }
  }

  /**
   * Group similar products across platforms
   */
  groupSimilarProducts(platforms) {
    const grouped = [];
    const allProducts = [];

    // Validate platforms object
    if (!platforms || typeof platforms !== 'object') {
      console.error('Invalid platforms object:', platforms);
      return [];
    }

    // Collect all products
    ['blinkit', 'instamart', 'zepto', 'bigbasket'].forEach(platform => {
      const platformProducts = platforms[platform];
      if (Array.isArray(platformProducts) && platformProducts.length > 0) {
        allProducts.push(...platformProducts.map(p => ({
          ...p,
          platform
        })));
      } else {
        console.log(`[${platform}] No products or invalid format`);
      }
    });

    // Check if we have any products
    if (!Array.isArray(allProducts) || allProducts.length === 0) {
      console.log('[Compare Service] No products to group');
      return [];
    }

    console.log(`[Compare Service] Grouping ${allProducts.length} products`);

    // Simple grouping by similar names (can be improved with fuzzy matching)
    const processedIds = new Set();

    allProducts.forEach(product => {
      if (processedIds.has(product.id)) return;

      const group = {
        name: this.normalizeName(product.name),
        brand: product.brand,
        unit: product.unit,
        variants: [product],
        lowestPrice: product.price,
        lowestPricePlatform: product.platform,
        highestPrice: product.price,
        averagePrice: product.price,
        savingsAmount: 0,
        savingsPercent: 0
      };

      // Find similar products from other platforms
      allProducts.forEach(otherProduct => {
        if (otherProduct.id !== product.id && 
            !processedIds.has(otherProduct.id) &&
            this.isSimilarProduct(product, otherProduct)) {
          
          // Check if this platform already exists in variants
          const platformExists = group.variants.some(v => v.platform === otherProduct.platform);
          
          if (!platformExists) {
            group.variants.push(otherProduct);
            processedIds.add(otherProduct.id);

            // Update price stats
            if (otherProduct.price < group.lowestPrice) {
              group.lowestPrice = otherProduct.price;
              group.lowestPricePlatform = otherProduct.platform;
            }
            if (otherProduct.price > group.highestPrice) {
              group.highestPrice = otherProduct.price;
            }
          } else {
            // Platform already exists, just mark as processed
            processedIds.add(otherProduct.id);
          }
        }
      });

      // Calculate average price
      const totalPrice = group.variants.reduce((sum, v) => sum + v.price, 0);
      group.averagePrice = (totalPrice / group.variants.length).toFixed(2);

      // Calculate savings
      group.savingsAmount = (group.highestPrice - group.lowestPrice).toFixed(2);
      if (group.highestPrice > 0) {
        group.savingsPercent = ((group.savingsAmount / group.highestPrice) * 100).toFixed(1);
      }

      processedIds.add(product.id);
      grouped.push(group);
    });

    return grouped;
  }

  /**
   * Check if two products are similar
   */
  isSimilarProduct(product1, product2) {
    // Normalize names for comparison
    const name1 = this.normalizeName(product1.name).toLowerCase();
    const name2 = this.normalizeName(product2.name).toLowerCase();

    // Check brand match
    if (product1.brand && product2.brand) {
      if (product1.brand.toLowerCase() !== product2.brand.toLowerCase()) {
        return false;
      }
    }

    // Check unit match
    if (product1.unit !== product2.unit) {
      return false;
    }

    // Simple name similarity check (can be improved)
    const words1 = new Set(name1.split(' '));
    const words2 = new Set(name2.split(' '));
    
    let commonWords = 0;
    words1.forEach(word => {
      if (words2.has(word) && word.length > 2) {
        commonWords++;
      }
    });

    // Consider similar if 50% or more words match
    const minWords = Math.min(words1.size, words2.size);
    return (commonWords / minWords) >= 0.5;
  }

  /**
   * Normalize product name for comparison
   */
  normalizeName(name) {
    return name
      .replace(/\s+/g, ' ')
      .replace(/[^a-zA-Z0-9\s]/g, '')
      .trim();
  }

  /**
   * Calculate total savings across products
   */
  calculateSavings(groupedProducts) {
    // Only consider products with actual savings (price difference > 0)
    const productsWithSavings = groupedProducts.filter(group => parseFloat(group.savingsAmount || 0) > 0);
    
    const totalSavings = productsWithSavings.reduce((sum, group) => {
      return sum + parseFloat(group.savingsAmount || 0);
    }, 0);

    const averageSavingsPercent = productsWithSavings.length > 0
      ? (productsWithSavings.reduce((sum, group) => sum + parseFloat(group.savingsPercent || 0), 0) / productsWithSavings.length)
      : 0;

    return {
      totalProducts: productsWithSavings.length,
      totalSavingsAmount: totalSavings.toFixed(2),
      averageSavingsPercent: averageSavingsPercent.toFixed(1),
      bestPlatform: this.findBestPlatform(productsWithSavings)
    };
  }

  /**
   * Find platform with most best prices
   */
  findBestPlatform(groupedProducts) {
    const platformCounts = {
      blinkit: 0,
      instamart: 0,
      zepto: 0,
      bigbasket: 0
    };

    groupedProducts.forEach(group => {
      if (group.lowestPricePlatform) {
        platformCounts[group.lowestPricePlatform]++;
      }
    });

    const bestPlatform = Object.entries(platformCounts)
      .sort((a, b) => b[1] - a[1])[0];

    return {
      name: bestPlatform[0],
      count: bestPlatform[1],
      percentage: groupedProducts.length > 0 
        ? ((bestPlatform[1] / groupedProducts.length) * 100).toFixed(1)
        : 0
    };
  }
}

module.exports = new CompareService();

