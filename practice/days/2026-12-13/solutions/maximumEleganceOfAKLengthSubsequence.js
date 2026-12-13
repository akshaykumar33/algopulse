var findMaximumElegance = function(items, k) {
    items.sort((a, b) => b[0] - a[0]);
    const n = items.length;
    const seen = new Set();
    const dupProfits = [];
    let totalProfit = 0;
    for (let i = 0; i < k; i++) {
        const profit = items[i][0];
        const cat = items[i][1];
        totalProfit += profit;
        if (seen.has(cat)) {
            dupProfits.push(profit);
        } else {
            seen.add(cat);
        }
    }
    let ans = totalProfit + seen.size * seen.size;
    for (let i = k; i < n && dupProfits.length > 0; i++) {
        const profit = items[i][0];
        const cat = items[i][1];
        if (!seen.has(cat)) {
            seen.add(cat);
            totalProfit += profit - dupProfits.pop();
            const cand = totalProfit + seen.size * seen.size;
            if (cand > ans) ans = cand;
        }
    }
    return ans;
};
