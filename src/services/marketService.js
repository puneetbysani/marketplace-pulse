/**
 * Market data service for fetching and processing marketplace metrics
 */
function getMarketPulse() {
  return {
    timestamp: new Date().toISOString(),
    activeListings: 0,
    dailyTransactions: 0,
    trendingCategories: [],
    priceIndex: 100
  };
}

function getTrends(category) {
  return {
    category,
    trend: 'stable',
    changePercent: 0,
    volume: 0
  };
}

module.exports = { getMarketPulse, getTrends };
