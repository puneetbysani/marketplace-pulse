const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.get('/api/pulse', (req, res) => {
  res.json({
    message: 'Marketplace Pulse API',
    version: '1.0.0',
    metrics: {
      activeListings: 0,
      dailyTransactions: 0,
      trendingCategories: []
    }
  });
});

app.listen(PORT, () => {
  console.log(`Marketplace Pulse server running on port ${PORT}`);
});

module.exports = app;
