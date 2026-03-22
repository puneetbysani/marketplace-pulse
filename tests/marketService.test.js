const { test } = require('node:test');
const assert = require('node:assert');
const { getMarketPulse, getTrends } = require('../src/services/marketService');

test('getMarketPulse returns valid pulse data', () => {
  const pulse = getMarketPulse();
  assert.ok(pulse.timestamp, 'should have timestamp');
  assert.strictEqual(typeof pulse.activeListings, 'number');
  assert.strictEqual(typeof pulse.dailyTransactions, 'number');
  assert.ok(Array.isArray(pulse.trendingCategories));
});

test('getTrends returns trend data for a category', () => {
  const trend = getTrends('electronics');
  assert.strictEqual(trend.category, 'electronics');
  assert.ok(trend.trend, 'should have trend direction');
  assert.strictEqual(typeof trend.changePercent, 'number');
});
