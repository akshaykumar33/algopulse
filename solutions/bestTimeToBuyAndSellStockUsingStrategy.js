var maxProfit = function(prices, strategy, k) {
  const n = prices.length;
  const prefOrig = new Float64Array(n + 1);
  const prefPrice = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) {
    prefOrig[i + 1] = prefOrig[i] + prices[i] * strategy[i];
    prefPrice[i + 1] = prefPrice[i] + prices[i];
  }
  const base = prefOrig[n];
  let bestDelta = 0;
  const half = k >> 1;
  for (let i = 0; i + k <= n; i++) {
    const newW = prefPrice[i + k] - prefPrice[i + half];
    const oldW = prefOrig[i + k] - prefOrig[i];
    const d = newW - oldW;
    if (d > bestDelta) bestDelta = d;
  }
  return base + bestDelta;
};
