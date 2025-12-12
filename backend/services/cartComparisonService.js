const blinkitService = require('./blinkitService');
const instamartService = require('./instamartService');
const zeptoService = require('./zeptoService');
const bigbasketService = require('./bigbasketService');
const couponService = require('./couponService');

class CartComparisonService {
  /**
   * Compare entire cart across all platforms
   * Returns total prices, delivery fees, and smart recommendations
   */
  async compareCart(cartItems, lat, lon) {
    try {
      console.log('[Cart Comparison] Comparing cart with', cartItems.length, 'items');

      // Fetch prices for all items from all platforms
      const platformPrices = await this.fetchAllPlatformPrices(cartItems, lat, lon);

      // Calculate totals for each platform
      const platformTotals = this.calculatePlatformTotals(platformPrices, cartItems);

      // Find best platform
      const bestPlatform = this.findBestPlatform(platformTotals);

      // Generate smart split recommendations
      const splitRecommendation = this.generateSplitRecommendation(platformPrices, cartItems);

      // Calculate savings
      const savings = this.calculateCartSavings(platformTotals);

      return {
        cartItems: cartItems.length,
        totalQuantity: cartItems.reduce((sum, item) => sum + item.quantity, 0),
        platformTotals,
        bestPlatform,
        splitRecommendation,
        savings,
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      console.error('[Cart Comparison] Error:', error);
      throw error;
    }
  }

  /**
   * Fetch prices from all platforms for cart items
   */
  async fetchAllPlatformPrices(cartItems, lat, lon) {
    const results = {
      blinkit: [],
      instamart: [],
      zepto: [],
      bigbasket: []
    };

    for (const item of cartItems) {
      try {
        const [blinkit, instamart, zepto, bigbasket] = await Promise.allSettled([
          blinkitService.searchProducts(item.name, lat, lon),
          instamartService.searchProducts(item.name, lat, lon),
          zeptoService.searchProducts(item.name, lat, lon),
          bigbasketService.searchProducts(item.name, lat, lon)
        ]);

        // Find matching products - try exact match first, then fallback
        const matchItem = (products, item, platform) => {
          if (!products || products.length === 0) return null;
          
          // Try exact match by product ID (if stored in cart)
          if (item.id) {
            const idMatch = products.find(p => p.id === item.id);
            if (idMatch) {
              console.log(`[Cart Comparison] Exact ID match for ${item.name} on ${platform}: ${idMatch.price}`);
              return idMatch;
            }
          }
          
          // If cart item has platform and it matches, prefer products from that platform
          // But we're already filtering by platform, so this is handled
          
          // Try exact match: name, brand, and size
          let match = products.find(p => 
            p.name.toLowerCase() === item.name.toLowerCase() &&
            p.brand === item.brand &&
            (item.size ? (p.size === item.size || p.unit === item.size) : true)
          );
          
          if (match) {
            console.log(`[Cart Comparison] Exact match for ${item.name} on ${platform}: ${match.price} (cart: ${item.price})`);
            // Check if price is reasonable (within 50% of cart price)
            if (item.price && Math.abs(match.price - item.price) / item.price > 0.5) {
              console.log(`[Cart Comparison] Price mismatch too large, will use cart price`);
            }
            return match;
          }
          
          // Try partial match: name and brand
          if (!match) {
            match = products.find(p => 
              p.name.toLowerCase() === item.name.toLowerCase() &&
              p.brand === item.brand
            );
          }
          
          if (match) {
            console.log(`[Cart Comparison] Partial match for ${item.name} on ${platform}: ${match.price} (cart: ${item.price})`);
            // Check if price is reasonable
            if (item.price && Math.abs(match.price - item.price) / item.price > 0.5) {
              console.log(`[Cart Comparison] Price mismatch too large, will use cart price`);
            }
            return match;
          }
          
          // Try loose match: name contains
          if (!match) {
            match = products.find(p => 
              p.name.toLowerCase().includes(item.name.toLowerCase()) &&
              p.brand === item.brand
            );
          }
          
          if (match) {
            console.log(`[Cart Comparison] Loose match for ${item.name} on ${platform}: ${match.price} (cart: ${item.price})`);
            // Check if price is reasonable - if not, return null to use cart price
            if (item.price && Math.abs(match.price - item.price) / item.price > 0.5) {
              console.log(`[Cart Comparison] Price mismatch too large, returning null to use cart price`);
              return null; // Return null so we use cart price instead
            }
            return match;
          }
          
          // Fallback to first result only if price is reasonable
          if (products[0] && item.price) {
            const priceDiff = Math.abs(products[0].price - item.price) / item.price;
            if (priceDiff > 0.5) {
              console.log(`[Cart Comparison] Fallback product price mismatch too large, will use cart price`);
              return null; // Use cart price instead
            }
          }
          
          return products[0] || null;
        };

        results.blinkit.push({
          item,
          product: blinkit.status === 'fulfilled' ? matchItem(blinkit.value, item, 'blinkit') : null
        });

        results.instamart.push({
          item,
          product: instamart.status === 'fulfilled' ? matchItem(instamart.value, item, 'instamart') : null
        });

        results.zepto.push({
          item,
          product: zepto.status === 'fulfilled' ? matchItem(zepto.value, item, 'zepto') : null
        });

        results.bigbasket.push({
          item,
          product: bigbasket.status === 'fulfilled' ? matchItem(bigbasket.value, item, 'bigbasket') : null
        });
      } catch (error) {
        console.error('[Cart Comparison] Error fetching item:', item.name, error);
      }
    }

    return results;
  }

  /**
   * Calculate total cost for each platform
   */
  calculatePlatformTotals(platformPrices, cartItems) {
    const platforms = ['blinkit', 'instamart', 'zepto', 'bigbasket'];
    const deliveryFees = {
      blinkit: 30,
      instamart: 18,
      zepto: 15,
      bigbasket: 35
    };

    const totals = {};

    platforms.forEach(platform => {
      let subtotal = 0;
      let itemCount = 0;
      let unavailableItems = [];

      platformPrices[platform].forEach(({ item, product }) => {
        if (product && product.price) {
          // Check if price difference is too large (more than 50%)
          // If so, use cart price instead (likely wrong product match)
          if (item.price && Math.abs(product.price - item.price) / item.price > 0.5) {
            console.log(`[Cart Comparison] Price mismatch for ${item.name} on ${platform}: API=${product.price}, Cart=${item.price}. Using cart price.`);
            subtotal += item.price * item.quantity;
            itemCount++;
          } else {
            // Use product price from API (reasonable match)
            subtotal += product.price * item.quantity;
            itemCount++;
          }
        } else if (item.price) {
          // Fallback: Use cart item's price if product not found
          console.log(`[Cart Comparison] Product not found for ${item.name} on ${platform}, using cart price: ${item.price}`);
          subtotal += item.price * item.quantity;
          itemCount++;
        } else {
          unavailableItems.push(item.name);
        }
      });

      const deliveryFee = subtotal > 0 ? deliveryFees[platform] : 0;
      
      // Calculate with best coupon
      const couponData = couponService.calculateFinalPrice(platform, subtotal, deliveryFee);
      
      totals[platform] = {
        subtotal: subtotal.toFixed(2),
        deliveryFee: deliveryFee.toFixed(2),
        couponDiscount: couponData.couponDiscount.toFixed(2),
        bankDiscount: couponData.bankDiscount.toFixed(2),
        total: couponData.finalPrice.toFixed(2),
        totalWithoutCoupon: (subtotal + deliveryFee).toFixed(2),
        itemCount,
        unavailableItems,
        platformName: platform.charAt(0).toUpperCase() + platform.slice(1),
        bestCoupon: couponData.bestCoupon,
        bestBankOffer: couponData.bestBankOffer
      };
    });

    return totals;
  }

  /**
   * Find platform with lowest total
   */
  findBestPlatform(platformTotals) {
    let bestPlatform = null;
    let lowestTotal = Infinity;

    Object.entries(platformTotals).forEach(([platform, data]) => {
      const total = parseFloat(data.total);
      if (total > 0 && total < lowestTotal) {
        lowestTotal = total;
        bestPlatform = platform;
      }
    });

    return {
      name: bestPlatform,
      total: platformTotals[bestPlatform]?.total || 0,
      savings: this.calculateBestPlatformSavings(platformTotals, bestPlatform)
    };
  }

  /**
   * Calculate savings by choosing best platform
   */
  calculateBestPlatformSavings(platformTotals, bestPlatform) {
    const bestTotal = parseFloat(platformTotals[bestPlatform]?.total || 0);
    const totals = Object.values(platformTotals)
      .map(data => parseFloat(data.total))
      .filter(t => t > 0);

    const maxTotal = Math.max(...totals);
    const savings = maxTotal - bestTotal;

    return {
      amount: savings.toFixed(2),
      percentage: maxTotal > 0 ? ((savings / maxTotal) * 100).toFixed(1) : 0
    };
  }

  /**
   * Generate smart split order recommendation
   * Example: Buy dairy from Blinkit, snacks from Zepto
   */
  generateSplitRecommendation(platformPrices, cartItems) {
    const platforms = ['blinkit', 'instamart', 'zepto', 'bigbasket'];
    const splitStrategy = [];
    const deliveryFees = {
      blinkit: 30,
      instamart: 18,
      zepto: 15,
      bigbasket: 35
    };

    // Find cheapest platform for each item
    cartItems.forEach((item, index) => {
      let cheapestPlatform = null;
      let cheapestPrice = Infinity;

      platforms.forEach(platform => {
        const platformItem = platformPrices[platform][index];
        if (platformItem.product && platformItem.product.price < cheapestPrice) {
          cheapestPrice = platformItem.product.price;
          cheapestPlatform = platform;
        }
      });

      if (cheapestPlatform) {
        const existing = splitStrategy.find(s => s.platform === cheapestPlatform);
        if (existing) {
          existing.items.push({
            name: item.name,
            quantity: item.quantity,
            price: cheapestPrice
          });
          existing.subtotal += cheapestPrice * item.quantity;
        } else {
          splitStrategy.push({
            platform: cheapestPlatform,
            items: [{
              name: item.name,
              quantity: item.quantity,
              price: cheapestPrice
            }],
            subtotal: cheapestPrice * item.quantity
          });
        }
      }
    });

    // Add delivery fees
    splitStrategy.forEach(strategy => {
      strategy.deliveryFee = deliveryFees[strategy.platform];
      strategy.total = strategy.subtotal + strategy.deliveryFee;
      strategy.platformName = strategy.platform.charAt(0).toUpperCase() + strategy.platform.slice(1);
    });

    // Calculate if split is beneficial
    const splitTotal = splitStrategy.reduce((sum, s) => sum + s.total, 0);
    const isBeneficial = splitStrategy.length > 1; // Only recommend if actually splitting

    return {
      recommended: isBeneficial,
      strategies: splitStrategy,
      totalCost: splitTotal.toFixed(2),
      totalDeliveryFees: splitStrategy.reduce((sum, s) => sum + s.deliveryFee, 0).toFixed(2)
    };
  }

  /**
   * Calculate total savings
   */
  calculateCartSavings(platformTotals) {
    const totals = Object.values(platformTotals)
      .map(data => parseFloat(data.total))
      .filter(t => t > 0);

    if (totals.length === 0) return { min: 0, max: 0, range: 0 };

    const min = Math.min(...totals);
    const max = Math.max(...totals);
    const range = max - min;

    return {
      minTotal: min.toFixed(2),
      maxTotal: max.toFixed(2),
      savingsRange: range.toFixed(2),
      savingsPercentage: max > 0 ? ((range / max) * 100).toFixed(1) : 0
    };
  }
}

module.exports = new CartComparisonService();

