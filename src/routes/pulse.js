const express = require('express');
const router = express.Router();
const { getMarketPulse, getTrends } = require('../services/marketService');

router.get('/', (req, res) => {
  res.json(getMarketPulse());
});

router.get('/trends/:category', (req, res) => {
  res.json(getTrends(req.params.category));
});

module.exports = router;
