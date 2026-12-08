var minPrice = function(prices, discounts) {
    prices.sort((a, b) => b - a);
    discounts.sort((a, b) => b - a);
    let ans = 0;
    const k = Math.min(prices.length, discounts.length);
    for (let i = 0; i < k; i++) {
        ans += prices[i] * (100 - discounts[i]) / 100;
    }
    for (let i = k; i < prices.length; i++) {
        ans += prices[i];
    }
    return ans;
};
