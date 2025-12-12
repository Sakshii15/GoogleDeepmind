const NodeCache = require('node-cache');

// Create a singleton cache instance
const cache = new NodeCache({ stdTTL: process.env.CACHE_TTL || 300 });

module.exports = cache;



