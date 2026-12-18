var paintWalls = function(cost, time) {
    const n = cost.length;
    const dp = new Array(n + 1).fill(1e9);
    dp[0] = 0;
    for (let i = 0; i < n; i++) {
        const c = cost[i];
        const t = time[i] + 1;
        for (let j = n; j > 0; j--) {
            const prev = j - t > 0 ? j - t : 0;
            const cand = dp[prev] + c;
            if (cand < dp[j]) dp[j] = cand;
        }
    }
    return dp[n];
};
