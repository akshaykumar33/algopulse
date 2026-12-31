var minDistance = function(houses, k) {
    const h = houses.slice().sort((a, b) => a - b);
    const n = h.length;
    const cost = Array.from({ length: n }, () => new Int32Array(n));
    for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
            cost[i][j] = cost[i][j - 1] + h[j] - h[(i + j) >> 1];
        }
    }
    const INF = 1e9;
    let dp = new Int32Array(n + 1);
    dp.fill(INF);
    for (let i = 1; i <= n; i++) {
        dp[i] = cost[0][i - 1];
    }
    for (let m = 2; m <= k; m++) {
        const ndp = new Int32Array(n + 1);
        ndp.fill(INF);
        for (let i = m; i <= n; i++) {
            let best = INF;
            for (let j = m - 1; j < i; j++) {
                const v = dp[j] + cost[j][i - 1];
                if (v < best) best = v;
            }
            ndp[i] = best;
        }
        dp = ndp;
    }
    return dp[n];
};
