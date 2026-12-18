var paintWalls = function(cost, time) {
    const n = cost.length;
    const dp = new Int32Array(n + 1).fill(1e9);
    dp[0] = 0;
    for (let i = 0; i < n; i++) {
        const c = cost[i], t = time[i] + 1;
        for (let j = n; j >= 0; j--) {
            const nj = Math.min(n, j + t);
            if (dp[j] + c < dp[nj]) dp[nj] = dp[j] + c;
        }
    }
    return dp[n];
};
