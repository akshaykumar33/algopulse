var maxProfit = function(prices) {
  let buy1 = -Infinity;
  let sell1 = 0;
  let buy2 = -Infinity;
  let sell2 = 0;
  for (let i = 0; i < prices.length; i++) {
    const p = prices[i];
    if (-p > buy1) buy1 = -p;
    if (buy1 + p > sell1) sell1 = buy1 + p;
    if (sell1 - p > buy2) buy2 = sell1 - p;
    if (buy2 + p > sell2) sell2 = buy2 + p;
  }
  return sell2;
};

module.exports = maxProfit;
