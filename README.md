# 🛒 Grocery Price Comparator

A smart, AI-powered web application that helps users compare grocery prices across multiple platforms (Blinkit, Instamart, Zepto, and BigBasket) to find the best deals and save money on their daily essentials.

## 📋 About

Grocery Price Comparator is a full-stack web application designed to simplify grocery shopping by providing real-time price comparisons across India's leading grocery delivery platforms. The application uses AI-powered product generation to dynamically fetch and compare products, helping users make informed purchasing decisions and maximize their savings.

### Key Highlights
- **Multi-Platform Comparison**: Compare prices across Blinkit, Instamart, Zepto, and BigBasket simultaneously
- **AI-Powered**: Uses Google Gemini AI to generate product data dynamically for any search query
- **Smart Cart Comparison**: Compare entire shopping carts and get recommendations for the best platform
- **Location-Aware**: Automatically detects user location for accurate pricing
- **Real-Time Data**: Dynamic product generation with time-based price variations

## ✨ Features

### 🔍 Product Search & Comparison
- **Intelligent Search**: Search for any grocery product and get instant price comparisons
- **Multi-Platform Results**: View prices from all platforms side-by-side in a compact, easy-to-read format
- **Product Grouping**: Automatically groups similar products across platforms for accurate comparison
- **Savings Calculation**: Shows potential savings when choosing the cheapest option
- **Discount Display**: Highlights discounts and offers available on each platform

### 🛒 Cart-Level Comparison
- **Full Cart Analysis**: Add multiple items to cart and compare total costs across platforms
- **Smart Recommendations**: Get recommendations for the best platform based on total cart value
- **Split Order Suggestions**: Receive suggestions for splitting orders across platforms to maximize savings
- **Delivery Fee Calculation**: Includes delivery fees in total cost calculations
- **Coupon Integration**: Shows available coupons and their impact on final price

### 💡 Smart Features
- **Cheaper Alternatives**: Suggests cheaper alternatives for products in your cart
- **Price History**: Track price trends over time (14-day history)
- **Location Detection**: Automatically detects your location using GPS for accurate pricing
- **Manual Location Selection**: Option to manually select or search for your location
- **Payment Integration**: Simulated payment gateway with multiple payment options (PhonePe, Google Pay, Paytm, UPI, Cards, COD)

### 🎨 User Experience
- **Modern UI**: Beautiful, responsive design with glassmorphism effects
- **Home Screen**: Swiggy-inspired home page with quick categories, popular products, and offers
- **Compact Cards**: Space-efficient product cards showing all platform prices at a glance
- **Shopping Cart**: Persistent shopping cart with quantity management
- **Navigation Menu**: Easy access to home, cart, and quick searches via hamburger menu

## 🛠️ Tech Stack

### Frontend
- **React 18.2.0** - UI framework
- **CSS3** - Styling with modern features (glassmorphism, gradients, animations)
- **Axios** - HTTP client for API calls
- **React Hooks** - State management (useState, useEffect, useCallback, useRef)

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Google Gemini AI** - AI-powered product generation
- **node-cache** - In-memory caching for performance
- **CORS** - Cross-origin resource sharing

### APIs & Services
- **OpenStreetMap Nominatim API** - Reverse geocoding for location detection
- **Google Generative AI (Gemini)** - Dynamic product data generation

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm (v6 or higher)
- Google Gemini API Key (optional, for AI features)

### Step 1: Clone the Repository
```bash
git clone <repository-url>
cd googledeepmind
```

### Step 2: Install Backend Dependencies
```bash
npm install
```

### Step 3: Install Frontend Dependencies
```bash
cd frontend
npm install
cd ..
```

### Step 4: Configure Environment Variables
Create a `.env` file in the root directory:
```env
PORT=3000
GEMINI_API_KEY=your_gemini_api_key_here
```

**Getting a Gemini API Key (Optional):**
1. Visit [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the API key and add it to your `.env` file

**Note**: The application works without a Gemini API key, but will use fallback product generation. For best results with dynamic product generation, add your API key.

### Step 5: Start the Application

**Terminal 1 - Start Backend:**
```bash
npm start
# or
node backend/server.js
```

**Terminal 2 - Start Frontend:**
```bash
cd frontend
PORT=3001 npm start
```

The application will be available at:
- **Frontend**: http://localhost:3001
- **Backend API**: http://localhost:3000

## 🚀 Usage

### Basic Product Search
1. Enter a product name in the search bar (e.g., "Milk", "Bread", "Eggs")
2. View price comparisons across all platforms
3. Click "Add to Cart" to add products to your shopping cart

### Cart Comparison
1. Add multiple products to your cart
2. Click "Compare Cart Prices" button
3. View total costs, delivery fees, and recommendations
4. Click "Proceed to Checkout" on your preferred platform

### Location Management
- Your location is automatically detected on page load
- Click on the location in the header to manually change it
- Search for cities or enter coordinates

## 📁 Project Structure

```
googledeepmind/
├── backend/
│   ├── data/
│   │   ├── productCatalog.js      # Static product catalog
│   │   └── priceHistory.json      # Price history data
│   ├── routes/
│   │   ├── compare.js              # Product comparison routes
│   │   ├── cart.js                 # Cart comparison routes
│   │   ├── blinkit.js              # Blinkit platform routes
│   │   ├── instamart.js            # Instamart platform routes
│   │   ├── zepto.js                # Zepto platform routes
│   │   └── bigbasket.js            # BigBasket platform routes
│   ├── services/
│   │   ├── aiProductService.js     # AI product generation
│   │   ├── dynamicPriceService.js  # Dynamic price generation
│   │   ├── compareService.js       # Product comparison logic
│   │   ├── cartComparisonService.js # Cart comparison logic
│   │   ├── alternativesService.js  # Cheaper alternatives
│   │   ├── couponService.js       # Coupon management
│   │   └── priceHistoryService.js  # Price history tracking
│   ├── cache.js                    # Caching utility
│   └── server.js                   # Express server
├── frontend/
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── components/
│       │   ├── HomeScreen.js       # Home page component
│       │   ├── ProductComparison.js # Product comparison display
│       │   ├── CartComparisonResults.js # Cart comparison display
│       │   ├── ShoppingCart.js     # Shopping cart sidebar
│       │   ├── PaymentPage.js      # Payment gateway
│       │   ├── Header.js           # App header with location
│       │   ├── SearchBar.js        # Search input component
│       │   └── HamburgerMenu.js    # Navigation menu
│       ├── services/
│       │   ├── api.js              # API service
│       │   └── locationService.js  # Location detection service
│       ├── App.js                  # Main app component
│       └── index.js                # Entry point
├── package.json                    # Backend dependencies
└── README.md                       # This file
```

## 🔌 API Endpoints

### Product Comparison
```
GET /api/compare/search?q={query}&lat={latitude}&lon={longitude}
```
Returns price comparison for a product across all platforms.

### Cart Comparison
```
POST /api/cart/compare
Body: { cartItems: [...], lat: string, lon: string }
```
Returns cart-level price comparison with recommendations.

### Health Check
```
GET /health
```
Returns API health status.

## 🎯 Key Features Explained

### 1. Dynamic Product Generation
- Uses Google Gemini AI to generate product data for any search query
- Falls back to intelligent pattern matching if AI is unavailable
- Supports 15-20 products per search for comprehensive comparison

### 2. Smart Product Matching
- Groups similar products across platforms by name, brand, and size
- Handles variations in product naming and packaging
- Validates prices to prevent mismatches

### 3. Cart-Level Intelligence
- Calculates total costs including delivery fees
- Suggests split orders across platforms for maximum savings
- Applies available coupons automatically

### 4. Location-Aware Pricing
- Automatically detects user location using browser geolocation
- Uses reverse geocoding to display location name
- Supports manual location selection

## 🔒 Environment Variables

| Variable | Description | Required | Default |
|----------|-------------|----------|---------|
| `PORT` | Backend server port | No | 3000 |
| `GEMINI_API_KEY` | Google Gemini API key | No | (uses fallback) |
| `ALLOWED_ORIGINS` | CORS allowed origins | No | localhost:3001, localhost:3000 |

## 📝 Notes

- The application uses caching to improve performance (3-minute cache TTL)
- Product prices are dynamically generated and may vary slightly based on time
- Location detection requires browser geolocation permissions
- Payment gateway is simulated for demonstration purposes

## 🤝 Contributing

This project was built for demonstration purposes. Feel free to fork and enhance!

## 📄 License

ISC

## 👨‍💻 Author

Built with ❤️ for smart grocery shopping

---

**Happy Shopping! Save More, Shop Smarter! 🛒💰**

