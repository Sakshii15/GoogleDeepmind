const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

// Middleware
app.use(cors({
  origin: process.env.ALLOWED_ORIGINS?.split(',') || ['http://localhost:3001', 'http://localhost:3000']
}));
app.use(express.json());

// Import routes
const blinkitRoutes = require('./routes/blinkit');
const instamartRoutes = require('./routes/instamart');
const zeptoRoutes = require('./routes/zepto');
const bigbasketRoutes = require('./routes/bigbasket');
const compareRoutes = require('./routes/compare');
const comparifyRoutes = require('./routes/comparify');
const catalogRoutes = require('./routes/catalog');
const cartRoutes = require('./routes/cart');
const priceTrackingRoutes = require('./routes/priceTracking');

// Routes
app.use('/api/blinkit', blinkitRoutes);
app.use('/api/instamart', instamartRoutes);
app.use('/api/zepto', zeptoRoutes);
app.use('/api/bigbasket', bigbasketRoutes);
app.use('/api/compare', compareRoutes);
app.use('/api/comparify', comparifyRoutes);
app.use('/api/catalog', catalogRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/tracking', priceTrackingRoutes);

// Root route
app.get('/', (req, res) => {
  res.json({ 
    message: 'Grocery Price Comparison API',
    version: '1.0.0',
    endpoints: {
      health: '/health',
      compare: '/api/compare/search?q=product&lat=28.465204&lon=77.06159',
      cart: '/api/cart/compare'
    },
    timestamp: new Date().toISOString()
  });
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Clear cache endpoint (for testing)
app.post('/api/cache/clear', (req, res) => {
  const cache = require('./cache');
  cache.flushAll();
  res.json({ success: true, message: 'Cache cleared' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(err.status || 500).json({
    error: err.message || 'Internal server error',
    timestamp: new Date().toISOString()
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📍 Environment: ${process.env.NODE_ENV || 'development'}`);
});

module.exports = app;

