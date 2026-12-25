var maxProfit = function(k, prices) {
  const n = prices.length;
  if (k === 0 || n <= 1) return 0;
  if (k >= (n >> 1)) {
    let ans = 0;
    for (let i = 1; i < n; i++) {
      if (prices[i] > prices[i - 1]) ans += prices[i] - prices[i - 1];
    }
    return ans;
  }
  const buy = new Array(k).fill(-Infinity);
  const sell = new Array(k).fill(0);
  for (let i = 0; i < n; i++) {
    const p = prices[i];
    for (let j = 0; j < k; j++) {
      const prev = j === 0 ? 0 : sell[j - 1];
      if (prev - p > buy[j]) buy[j] = prev - p;
      if (buy[j] + p > sell[j]) sell[j] = buy[j] + p;
    }
  }
  return sell[k - 1];
};

module.exports = maxProfit;
