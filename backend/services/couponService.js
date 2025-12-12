class CouponService {
  constructor() {
    // Mock coupon database - in production, fetch from platform APIs
    this.coupons = {
      blinkit: [
        {
          code: 'FIRST50',
          description: 'Flat ₹50 off on first order',
          minOrder: 0,
          discount: 50,
          type: 'flat',
          applicable: 'first_order'
        },
        {
          code: 'SAVE100',
          description: '₹100 off on orders above ₹500',
          minOrder: 500,
          discount: 100,
          type: 'flat',
          applicable: 'all'
        },
        {
          code: 'BLINK20',
          description: '20% off up to ₹150',
          minOrder: 300,
          discount: 20,
          maxDiscount: 150,
          type: 'percentage',
          applicable: 'all'
        }
      ],
      instamart: [
        {
          code: 'INSTA30',
          description: '₹30 off on orders above ₹200',
          minOrder: 200,
          discount: 30,
          type: 'flat',
          applicable: 'all'
        },
        {
          code: 'SWIGGY50',
          description: '₹50 off on orders above ₹300',
          minOrder: 300,
          discount: 50,
          type: 'flat',
          applicable: 'all'
        },
        {
          code: 'MART15',
          description: '15% off up to ₹100',
          minOrder: 250,
          discount: 15,
          maxDiscount: 100,
          type: 'percentage',
          applicable: 'all'
        }
      ],
      zepto: [
        {
          code: 'ZEPTO100',
          description: 'Flat ₹100 off on orders above ₹400',
          minOrder: 400,
          discount: 100,
          type: 'flat',
          applicable: 'all'
        },
        {
          code: 'FAST50',
          description: '₹50 off on first 3 orders',
          minOrder: 250,
          discount: 50,
          type: 'flat',
          applicable: 'first_three'
        },
        {
          code: 'ZEPTO25',
          description: '25% off up to ₹200',
          minOrder: 350,
          discount: 25,
          maxDiscount: 200,
          type: 'percentage',
          applicable: 'all'
        }
      ],
      bigbasket: [
        {
          code: 'BB150',
          description: '₹150 off on orders above ₹600',
          minOrder: 600,
          discount: 150,
          type: 'flat',
          applicable: 'all'
        },
        {
          code: 'BIGB20',
          description: '20% off up to ₹100',
          minOrder: 400,
          discount: 20,
          maxDiscount: 100,
          type: 'percentage',
          applicable: 'all'
        }
      ]
    };
    
    // Bank offers
    this.bankOffers = {
      blinkit: [
        { bank: 'HDFC', discount: 10, maxDiscount: 100, minOrder: 500 },
        { bank: 'ICICI', discount: 15, maxDiscount: 150, minOrder: 600 }
      ],
      instamart: [
        { bank: 'SBI', discount: 10, maxDiscount: 75, minOrder: 400 },
        { bank: 'Axis', discount: 12, maxDiscount: 100, minOrder: 500 }
      ],
      zepto: [
        { bank: 'HDFC', discount: 15, maxDiscount: 150, minOrder: 500 },
        { bank: 'Kotak', discount: 10, maxDiscount: 100, minOrder: 400 }
      ],
      bigbasket: [
        { bank: 'ICICI', discount: 10, maxDiscount: 120, minOrder: 600 },
        { bank: 'HDFC', discount: 12, maxDiscount: 150, minOrder: 700 }
      ]
    };
  }
  
  /**
   * Get applicable coupons for a platform and order value
   */
  getApplicableCoupons(platform, orderValue) {
    const platformCoupons = this.coupons[platform] || [];
    
    return platformCoupons
      .filter(coupon => orderValue >= coupon.minOrder)
      .map(coupon => ({
        ...coupon,
        calculatedDiscount: this.calculateDiscount(coupon, orderValue)
      }))
      .sort((a, b) => b.calculatedDiscount - a.calculatedDiscount);
  }
  
  /**
   * Calculate discount amount
   */
  calculateDiscount(coupon, orderValue) {
    if (coupon.type === 'flat') {
      return coupon.discount;
    } else if (coupon.type === 'percentage') {
      const discount = (orderValue * coupon.discount) / 100;
      return Math.min(discount, coupon.maxDiscount || discount);
    }
    return 0;
  }
  
  /**
   * Get best coupon for platform
   */
  getBestCoupon(platform, orderValue) {
    const coupons = this.getApplicableCoupons(platform, orderValue);
    return coupons[0] || null;
  }
  
  /**
   * Get bank offers
   */
  getBankOffers(platform, orderValue) {
    const offers = this.bankOffers[platform] || [];
    
    return offers
      .filter(offer => orderValue >= offer.minOrder)
      .map(offer => ({
        ...offer,
        calculatedDiscount: Math.min((orderValue * offer.discount) / 100, offer.maxDiscount)
      }))
      .sort((a, b) => b.calculatedDiscount - a.calculatedDiscount);
  }
  
  /**
   * Calculate final price with best coupon and bank offer
   */
  calculateFinalPrice(platform, orderValue, deliveryFee = 0) {
    const bestCoupon = this.getBestCoupon(platform, orderValue);
    const bestBankOffer = this.getBankOffers(platform, orderValue)[0];
    
    let finalPrice = orderValue + deliveryFee;
    let couponDiscount = 0;
    let bankDiscount = 0;
    
    if (bestCoupon) {
      couponDiscount = bestCoupon.calculatedDiscount;
      finalPrice -= couponDiscount;
    }
    
    if (bestBankOffer) {
      bankDiscount = bestBankOffer.calculatedDiscount;
      // Bank offers usually don't stack with coupons, take the better one
      if (bankDiscount > couponDiscount) {
        finalPrice = orderValue + deliveryFee - bankDiscount;
        couponDiscount = 0;
      } else {
        bankDiscount = 0;
      }
    }
    
    return {
      originalPrice: orderValue,
      deliveryFee,
      couponDiscount,
      bankDiscount,
      finalPrice,
      totalSavings: couponDiscount + bankDiscount,
      bestCoupon: couponDiscount > 0 ? bestCoupon : null,
      bestBankOffer: bankDiscount > 0 ? bestBankOffer : null
    };
  }
}

module.exports = new CouponService();



