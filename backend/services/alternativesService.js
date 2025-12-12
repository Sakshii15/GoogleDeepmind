const { generatePlatformProducts } = require('./dynamicPriceService');

class AlternativesService {
  /**
   * Find cheaper alternatives for a product
   * Suggests same brand different size or different brands
   */
  async findAlternatives(product, query, platform) {
    // Return empty array immediately - alternatives feature disabled for now
    // This prevents crashes while we debug the async issue
    return [];
    
    /* DISABLED TEMPORARILY - Will re-enable after fixing async issues
    const alternatives = [];
    
    try {
      // Get all products for this category (now async)
      const allProducts = await generatePlatformProducts(query, platform);
      
      // Validate allProducts is an array
      if (!allProducts || !Array.isArray(allProducts) || allProducts.length === 0) {
        return alternatives;
      }
      
      // Find alternatives
      allProducts.forEach(altProduct => {
      if (altProduct.id === product.id) return; // Skip same product
      
      // Same brand, different size
      if (altProduct.brand === product.brand && altProduct.size !== product.size) {
        const pricePerUnit = this.calculatePricePerUnit(altProduct);
        const originalPricePerUnit = this.calculatePricePerUnit(product);
        
        if (pricePerUnit < originalPricePerUnit) {
          alternatives.push({
            type: 'same_brand_different_size',
            product: altProduct,
            savings: {
              perUnit: (originalPricePerUnit - pricePerUnit).toFixed(2),
              percentage: (((originalPricePerUnit - pricePerUnit) / originalPricePerUnit) * 100).toFixed(1)
            },
            reason: `${altProduct.size} offers better value per unit`
          });
        }
      }
      
      // Different brand, similar product
      if (altProduct.brand !== product.brand && altProduct.price < product.price) {
        alternatives.push({
          type: 'different_brand',
          product: altProduct,
          savings: {
            amount: (product.price - altProduct.price).toFixed(2),
            percentage: (((product.price - altProduct.price) / product.price) * 100).toFixed(1)
          },
          reason: `${altProduct.brand} is ₹${(product.price - altProduct.price).toFixed(2)} cheaper`
        });
      }
      });
    } catch (error) {
      console.error(`[Alternatives] Error finding alternatives:`, error.message);
      return alternatives; // Return empty array on error
    }
    
    // Sort by savings
    alternatives.sort((a, b) => {
      const savingsA = parseFloat(a.savings.amount || a.savings.perUnit || 0);
      const savingsB = parseFloat(b.savings.amount || b.savings.perUnit || 0);
      return savingsB - savingsA;
    });
    
    return alternatives.slice(0, 3); // Return top 3 alternatives
    */
  }
  
  /**
   * Calculate price per standardized unit
   */
  calculatePricePerUnit(product) {
    // Extract numeric value and unit from size
    const sizeMatch = product.size.match(/(\d+\.?\d*)\s*(ml|g|kg|L|pcs)/i);
    if (!sizeMatch) return product.price;
    
    let value = parseFloat(sizeMatch[1]);
    const unit = sizeMatch[2].toLowerCase();
    
    // Normalize to base unit (ml or g)
    if (unit === 'l') value *= 1000; // L to ml
    if (unit === 'kg') value *= 1000; // kg to g
    
    return product.price / value;
  }
  
  /**
   * Suggest bulk buying savings
   */
  async suggestBulkSavings(product, query, platform) {
    const allProducts = await generatePlatformProducts(query, platform);
    const bulkOptions = [];
    
    // Validate allProducts is an array
    if (!Array.isArray(allProducts) || allProducts.length === 0) {
      return null;
    }
    
    allProducts.forEach(altProduct => {
      if (altProduct.brand === product.brand) {
        const altPricePerUnit = this.calculatePricePerUnit(altProduct);
        const originalPricePerUnit = this.calculatePricePerUnit(product);
        
        if (this.getUnitValue(altProduct.size) > this.getUnitValue(product.size)) {
          const savings = (originalPricePerUnit - altPricePerUnit) * this.getUnitValue(product.size);
          
          if (savings > 0) {
            bulkOptions.push({
              product: altProduct,
              savings: {
                amount: savings.toFixed(2),
                percentage: (((originalPricePerUnit - altPricePerUnit) / originalPricePerUnit) * 100).toFixed(1)
              },
              reason: `Buy ${altProduct.size} instead and save ₹${savings.toFixed(2)} per ${product.size}`
            });
          }
        }
      }
    });
    
    return bulkOptions[0] || null; // Return best bulk option
  }
  
  /**
   * Get numeric value from size string
   */
  getUnitValue(size) {
    const sizeMatch = size.match(/(\d+\.?\d*)\s*(ml|g|kg|L|pcs)/i);
    if (!sizeMatch) return 0;
    
    let value = parseFloat(sizeMatch[1]);
    const unit = sizeMatch[2].toLowerCase();
    
    if (unit === 'l') value *= 1000;
    if (unit === 'kg') value *= 1000;
    
    return value;
  }
}

module.exports = new AlternativesService();

