/**
 * AI-Powered Product Generation Service
 * Uses Google Gemini API to generate realistic product data for any search query
 */

const { GoogleGenerativeAI } = require('@google/generative-ai');

// Initialize Gemini AI
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || 'YOUR_API_KEY_HERE';
let genAI = null;
let model = null;

try {
  if (GEMINI_API_KEY && GEMINI_API_KEY !== 'YOUR_API_KEY_HERE' && GEMINI_API_KEY.length > 20) {
    genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
    // Use gemini-pro (most compatible and widely available)
    try {
      model = genAI.getGenerativeModel({ model: 'gemini-pro' });
      console.log('✅ Gemini AI initialized successfully with gemini-pro');
    } catch (proError) {
      // Try gemini-1.5-pro as fallback
      try {
        model = genAI.getGenerativeModel({ model: 'gemini-1.5-pro' });
        console.log('✅ Gemini AI initialized successfully with gemini-1.5-pro');
      } catch (pro15Error) {
        console.log('⚠️  Could not initialize Gemini model. Using fallback.');
        console.log('   Error:', pro15Error.message);
        model = null;
      }
    }
  } else {
    console.log('⚠️  Gemini API key not set or invalid. Using fallback product generation.');
    console.log('💡 To enable AI: Set GEMINI_API_KEY in .env file');
    console.log('💡 Get API key from: https://aistudio.google.com/app/apikey');
  }
} catch (error) {
  console.log('⚠️  Gemini AI initialization failed. Using fallback:', error.message);
  model = null;
}

/**
 * Generate products using AI for any query
 */
async function generateProductsWithAI(query) {
  if (!model) {
    return generateFallbackProducts(query);
  }

  // Re-initialize model if needed (in case it was null)
  if (!genAI || !model) {
    return generateFallbackProducts(query);
  }

  try {
    const prompt = `You are a grocery product database for Indian market. Generate a realistic list of 15-20 grocery products for the search query: "${query}".

For each product, provide:
- Product name (specific, with brand)
- Brand name
- Size/weight (realistic for India, like "500 ml", "1 kg", "200 g", etc.)
- Category (Dairy, Bakery, Snacks, Beverages, Personal Care, Household, Fruits, Vegetables, Staples, etc.)

Return ONLY a valid JSON array in this exact format, no markdown, no explanation, no code blocks:
[
  {"name": "Product Name", "brand": "Brand", "size": "500 ml", "category": "Category"},
  {"name": "Product Name 2", "brand": "Brand 2", "size": "1 kg", "category": "Category"}
]

Important: 
- Use popular Indian brands like Amul, Britannia, Parle, Nestle, Tata, ITC, HUL, etc.
- Make products relevant to the search query
- Include variety (different brands, sizes)
- Keep sizes realistic for Indian market
- Return ONLY the JSON array, nothing else`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text().trim();
    
    // Extract JSON from response - try multiple methods
    let products = null;
    
    // Method 1: Try parsing directly if it's pure JSON
    try {
      products = JSON.parse(text);
      if (Array.isArray(products)) {
        console.log(`[AI] Generated ${products.length} products for query: ${query}`);
        return products;
      }
    } catch (e) {
      // Not pure JSON, continue to extraction
    }
    
    // Method 2: Extract JSON array from markdown or text
    const jsonMatch = text.match(/\[[\s\S]*?\]/);
    if (jsonMatch) {
      try {
        products = JSON.parse(jsonMatch[0]);
        if (Array.isArray(products) && products.length > 0) {
          console.log(`[AI] Generated ${products.length} products for query: ${query}`);
          return products;
        }
      } catch (e) {
        console.log(`[AI] JSON parsing error: ${e.message}`);
      }
    }
    
    throw new Error('Could not extract valid JSON array from AI response');
  } catch (error) {
    console.log(`[AI] Error generating products: ${error.message}. Using fallback.`);
    return generateFallbackProducts(query);
  }
}

/**
 * Fallback product generation when AI is not available
 */
function generateFallbackProducts(query) {
  const normalizedQuery = query.toLowerCase().trim();
  
  // Smart fallback based on query type
  const templates = {
    // Common grocery items
    default: [
      { name: `Premium ${query}`, brand: 'Generic', size: '500 g', category: 'Grocery' },
      { name: `Fresh ${query}`, brand: 'Farm Fresh', size: '1 kg', category: 'Grocery' },
      { name: `Organic ${query}`, brand: 'Organic India', size: '500 g', category: 'Grocery' },
      { name: `Select ${query}`, brand: 'Store Brand', size: '250 g', category: 'Grocery' },
      { name: `Classic ${query}`, brand: 'Heritage', size: '1 kg', category: 'Grocery' },
      { name: `Best ${query}`, brand: 'Top Choice', size: '500 g', category: 'Grocery' },
      { name: `Deluxe ${query}`, brand: 'Premium', size: '750 g', category: 'Grocery' },
      { name: `Value Pack ${query}`, brand: 'Economy', size: '2 kg', category: 'Grocery' },
      { name: `Family Pack ${query}`, brand: 'Family', size: '1.5 kg', category: 'Grocery' },
      { name: `Special ${query}`, brand: 'Special', size: '500 g', category: 'Grocery' }
    ]
  };

  // Smart category detection
  let products = templates.default;
  
  // Customize based on query patterns
  if (normalizedQuery.match(/milk|curd|yogurt|dahi|paneer|cheese|butter/)) {
    products = [
      { name: `Amul ${query}`, brand: 'Amul', size: '500 ml', category: 'Dairy' },
      { name: `Mother Dairy ${query}`, brand: 'Mother Dairy', size: '500 ml', category: 'Dairy' },
      { name: `Nestle ${query}`, brand: 'Nestle', size: '400 g', category: 'Dairy' },
      { name: `Britannia ${query}`, brand: 'Britannia', size: '200 g', category: 'Dairy' },
      { name: `Amul Gold ${query}`, brand: 'Amul', size: '1 L', category: 'Dairy' },
      { name: `Nandini ${query}`, brand: 'Nandini', size: '500 ml', category: 'Dairy' },
      { name: `Heritage ${query}`, brand: 'Heritage', size: '500 ml', category: 'Dairy' },
      { name: `Arokya ${query}`, brand: 'Arokya', size: '500 ml', category: 'Dairy' },
      { name: `Country Delight ${query}`, brand: 'Country Delight', size: '500 ml', category: 'Dairy' },
      { name: `Govind ${query}`, brand: 'Govind', size: '500 ml', category: 'Dairy' }
    ];
  } else if (normalizedQuery.match(/bread|bun|pav|roti|naan/)) {
    products = [
      { name: `Britannia ${query}`, brand: 'Britannia', size: '400 g', category: 'Bakery' },
      { name: `Harvest Gold ${query}`, brand: 'Harvest Gold', size: '400 g', category: 'Bakery' },
      { name: `Modern ${query}`, brand: 'Modern', size: '400 g', category: 'Bakery' },
      { name: `English Oven ${query}`, brand: 'English Oven', size: '400 g', category: 'Bakery' },
      { name: `Wibs ${query}`, brand: 'Wibs', size: '400 g', category: 'Bakery' },
      { name: `Kitty ${query}`, brand: 'Kitty', size: '400 g', category: 'Bakery' },
      { name: `Wonder ${query}`, brand: 'Wonder', size: '400 g', category: 'Bakery' },
      { name: `Bakers ${query}`, brand: 'Bakers', size: '400 g', category: 'Bakery' },
      { name: `Sunfeast ${query}`, brand: 'Sunfeast', size: '400 g', category: 'Bakery' }
    ];
  } else if (normalizedQuery.match(/biscuit|cookie|cake/)) {
    products = [
      { name: `Parle-G ${query}`, brand: 'Parle', size: '1 kg', category: 'Snacks' },
      { name: `Britannia Good Day ${query}`, brand: 'Britannia', size: '600 g', category: 'Snacks' },
      { name: `Sunfeast ${query}`, brand: 'Sunfeast', size: '300 g', category: 'Snacks' },
      { name: `Britannia Marie ${query}`, brand: 'Britannia', size: '1 kg', category: 'Snacks' },
      { name: `Oreo ${query}`, brand: 'Oreo', size: '300 g', category: 'Snacks' },
      { name: `Parle Monaco ${query}`, brand: 'Parle', size: '400 g', category: 'Snacks' },
      { name: `Britannia Bourbon ${query}`, brand: 'Britannia', size: '400 g', category: 'Snacks' },
      { name: `Sunfeast Dark Fantasy ${query}`, brand: 'Sunfeast', size: '300 g', category: 'Snacks' },
      { name: `Unibic ${query}`, brand: 'Unibic', size: '300 g', category: 'Snacks' },
      { name: `McVitie's ${query}`, brand: "McVitie's", size: '300 g', category: 'Snacks' },
      { name: `Britannia NutriChoice ${query}`, brand: 'Britannia', size: '300 g', category: 'Snacks' },
      { name: `Parle Hide & Seek ${query}`, brand: 'Parle', size: '300 g', category: 'Snacks' }
    ];
  } else if (normalizedQuery.match(/rice|wheat|atta|flour|dal|pulses/)) {
    products = [
      { name: `India Gate ${query}`, brand: 'India Gate', size: '5 kg', category: 'Staples' },
      { name: `Aashirvaad ${query}`, brand: 'Aashirvaad', size: '5 kg', category: 'Staples' },
      { name: `Fortune ${query}`, brand: 'Fortune', size: '5 kg', category: 'Staples' },
      { name: `Tata Sampann ${query}`, brand: 'Tata', size: '1 kg', category: 'Staples' },
      { name: `Daawat ${query}`, brand: 'Daawat', size: '5 kg', category: 'Staples' },
      { name: `Kohinoor ${query}`, brand: 'Kohinoor', size: '5 kg', category: 'Staples' },
      { name: `India Gate Classic ${query}`, brand: 'India Gate', size: '1 kg', category: 'Staples' },
      { name: `Aashirvaad Select ${query}`, brand: 'Aashirvaad', size: '1 kg', category: 'Staples' },
      { name: `Fortune Biryani ${query}`, brand: 'Fortune', size: '1 kg', category: 'Staples' },
      { name: `Royal ${query}`, brand: 'Royal', size: '5 kg', category: 'Staples' },
      { name: `Tilda ${query}`, brand: 'Tilda', size: '1 kg', category: 'Staples' },
      { name: `Nature Fresh ${query}`, brand: 'Nature Fresh', size: '5 kg', category: 'Staples' }
    ];
  } else if (normalizedQuery.match(/oil|ghee/)) {
    products = [
      { name: `Fortune ${query}`, brand: 'Fortune', size: '1 L', category: 'Cooking Oil' },
      { name: `Saffola ${query}`, brand: 'Saffola', size: '1 L', category: 'Cooking Oil' },
      { name: `Sundrop ${query}`, brand: 'Sundrop', size: '1 L', category: 'Cooking Oil' },
      { name: `Dhara ${query}`, brand: 'Dhara', size: '1 L', category: 'Cooking Oil' },
      { name: `Amul ${query}`, brand: 'Amul', size: '500 ml', category: 'Cooking Oil' },
      { name: `Saffola Active ${query}`, brand: 'Saffola', size: '1 L', category: 'Cooking Oil' },
      { name: `Fortune Mustard ${query}`, brand: 'Fortune', size: '1 L', category: 'Cooking Oil' },
      { name: `Oleev ${query}`, brand: 'Oleev', size: '1 L', category: 'Cooking Oil' },
      { name: `Emami Healthy ${query}`, brand: 'Emami', size: '1 L', category: 'Cooking Oil' },
      { name: `Gemini ${query}`, brand: 'Gemini', size: '1 L', category: 'Cooking Oil' },
      { name: `Fortune Soya ${query}`, brand: 'Fortune', size: '1 L', category: 'Cooking Oil' },
      { name: `Parachute ${query}`, brand: 'Parachute', size: '1 L', category: 'Cooking Oil' }
    ];
  } else if (normalizedQuery.match(/tea|coffee/)) {
    products = [
      { name: `Tata Tea ${query}`, brand: 'Tata', size: '500 g', category: 'Beverages' },
      { name: `Red Label ${query}`, brand: 'Red Label', size: '500 g', category: 'Beverages' },
      { name: `Nescafe ${query}`, brand: 'Nescafe', size: '200 g', category: 'Beverages' },
      { name: `Bru ${query}`, brand: 'Bru', size: '200 g', category: 'Beverages' },
      { name: `Taj Mahal ${query}`, brand: 'Taj Mahal', size: '500 g', category: 'Beverages' },
      { name: `Tata Tea Gold ${query}`, brand: 'Tata', size: '500 g', category: 'Beverages' },
      { name: `Red Label Natural Care ${query}`, brand: 'Red Label', size: '500 g', category: 'Beverages' },
      { name: `Nescafe Gold ${query}`, brand: 'Nescafe', size: '100 g', category: 'Beverages' },
      { name: `Bru Gold ${query}`, brand: 'Bru', size: '100 g', category: 'Beverages' },
      { name: `Society ${query}`, brand: 'Society', size: '500 g', category: 'Beverages' },
      { name: `Lipton ${query}`, brand: 'Lipton', size: '500 g', category: 'Beverages' },
      { name: `Tata Coffee Grand ${query}`, brand: 'Tata', size: '200 g', category: 'Beverages' }
    ];
  } else if (normalizedQuery.match(/soap|shampoo|toothpaste|detergent|wash/)) {
    products = [
      { name: `Dettol ${query}`, brand: 'Dettol', size: '125 g', category: 'Personal Care' },
      { name: `Dove ${query}`, brand: 'Dove', size: '100 g', category: 'Personal Care' },
      { name: `Colgate ${query}`, brand: 'Colgate', size: '200 g', category: 'Personal Care' },
      { name: `Clinic Plus ${query}`, brand: 'Clinic Plus', size: '400 ml', category: 'Personal Care' },
      { name: `Surf Excel ${query}`, brand: 'Surf Excel', size: '1 kg', category: 'Household' },
      { name: `Lux ${query}`, brand: 'Lux', size: '125 g', category: 'Personal Care' },
      { name: `Lifebuoy ${query}`, brand: 'Lifebuoy', size: '125 g', category: 'Personal Care' },
      { name: `Pantene ${query}`, brand: 'Pantene', size: '340 ml', category: 'Personal Care' },
      { name: `Head & Shoulders ${query}`, brand: 'Head & Shoulders', size: '340 ml', category: 'Personal Care' },
      { name: `Pepsodent ${query}`, brand: 'Pepsodent', size: '200 g', category: 'Personal Care' },
      { name: `Ariel ${query}`, brand: 'Ariel', size: '2 kg', category: 'Household' },
      { name: `Tide ${query}`, brand: 'Tide', size: '2 kg', category: 'Household' },
      { name: `Rin ${query}`, brand: 'Rin', size: '2 kg', category: 'Household' }
    ];
  } else if (normalizedQuery.match(/apple|banana|orange|mango|grape|fruit/)) {
    products = [
      { name: `Fresh ${query}`, brand: 'Farm Fresh', size: '1 kg', category: 'Fruits' },
      { name: `Organic ${query}`, brand: 'Organic', size: '500 g', category: 'Fruits' },
      { name: `Premium ${query}`, brand: 'Select', size: '1 kg', category: 'Fruits' },
      { name: `Imported ${query}`, brand: 'Import', size: '500 g', category: 'Fruits' },
      { name: `Shimla ${query}`, brand: 'Fresh', size: '1 kg', category: 'Fruits' },
      { name: `Kashmiri ${query}`, brand: 'Fresh', size: '1 kg', category: 'Fruits' },
      { name: `Royal Gala ${query}`, brand: 'Fresh', size: '1 kg', category: 'Fruits' },
      { name: `Fuji ${query}`, brand: 'Fresh', size: '500 g', category: 'Fruits' },
      { name: `Alphonso ${query}`, brand: 'Fresh', size: '1 kg', category: 'Fruits' },
      { name: `Kesar ${query}`, brand: 'Fresh', size: '1 kg', category: 'Fruits' }
    ];
  } else if (normalizedQuery.match(/potato|onion|tomato|carrot|vegetable|veggie|lady finger|okra|brinjal|cauliflower|cabbage/)) {
    products = [
      { name: `Fresh ${query}`, brand: 'Farm Fresh', size: '1 kg', category: 'Vegetables' },
      { name: `Organic ${query}`, brand: 'Organic', size: '500 g', category: 'Vegetables' },
      { name: `Local ${query}`, brand: 'Local Farm', size: '1 kg', category: 'Vegetables' },
      { name: `Premium ${query}`, brand: 'Select', size: '1 kg', category: 'Vegetables' },
      { name: `Farm Fresh ${query}`, brand: 'Farm Fresh', size: '500 g', category: 'Vegetables' }
    ];
  } else if (normalizedQuery.match(/coconut|nariyal/)) {
    products = [
      { name: 'Fresh Coconut', brand: 'Fresh', size: '1 pc', category: 'Fruits' },
      { name: 'Coconut Water', brand: 'Fresh', size: '500 ml', category: 'Beverages' },
      { name: 'Parachute Coconut Oil', brand: 'Parachute', size: '1 L', category: 'Oil' },
      { name: 'Marico Coconut Oil', brand: 'Marico', size: '1 L', category: 'Oil' },
      { name: 'Cocoraj Coconut Oil', brand: 'Cocoraj', size: '1 L', category: 'Oil' }
    ];
  } else if (normalizedQuery.match(/juice|drink|beverage/)) {
    products = [
      { name: 'Real Fruit Juice Orange', brand: 'Real', size: '1 L', category: 'Beverages' },
      { name: 'Tropicana Orange Juice', brand: 'Tropicana', size: '1 L', category: 'Beverages' },
      { name: 'Real Fruit Juice Apple', brand: 'Real', size: '1 L', category: 'Beverages' },
      { name: 'Tropicana Apple Juice', brand: 'Tropicana', size: '1 L', category: 'Beverages' },
      { name: 'Real Fruit Juice Mixed Fruit', brand: 'Real', size: '1 L', category: 'Beverages' },
      { name: 'Frooti Mango Drink', brand: 'Frooti', size: '1 L', category: 'Beverages' }
    ];
  } else if (normalizedQuery.match(/ghee|clarified butter/)) {
    products = [
      { name: 'Amul Pure Ghee', brand: 'Amul', size: '500 g', category: 'Dairy' },
      { name: 'Mother Dairy Ghee', brand: 'Mother Dairy', size: '500 g', category: 'Dairy' },
      { name: 'Nandini Ghee', brand: 'Nandini', size: '500 g', category: 'Dairy' },
      { name: 'Aashirvaad Ghee', brand: 'Aashirvaad', size: '500 g', category: 'Dairy' },
      { name: 'Country Delight Ghee', brand: 'Country Delight', size: '500 g', category: 'Dairy' }
    ];
  } else if (normalizedQuery.match(/honey|shahad/)) {
    products = [
      { name: 'Dabur Honey', brand: 'Dabur', size: '500 g', category: 'Staples' },
      { name: 'Himalaya Honey', brand: 'Himalaya', size: '500 g', category: 'Staples' },
      { name: 'Zandu Pure Honey', brand: 'Zandu', size: '500 g', category: 'Staples' },
      { name: 'Organic Honey', brand: 'Organic', size: '500 g', category: 'Staples' }
    ];
  }

  console.log(`[Fallback] Generated ${products.length} products for query: ${query}`);
  return products;
}

/**
 * Main export - generate products for any query
 */
async function getProductsForQuery(query) {
  if (!query || query.trim().length === 0) {
    return [];
  }

  try {
    // Try AI first, fallback if needed
    const products = await generateProductsWithAI(query);
    return products || [];
  } catch (error) {
    console.error('[AI Product Service] Error:', error);
    return generateFallbackProducts(query);
  }
}

module.exports = {
  getProductsForQuery,
  generateProductsWithAI,
  generateFallbackProducts
};

