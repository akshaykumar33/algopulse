var maxProfit = function(n, edges, score) {
    const pre = new Int32Array(n);
    for (const [u, v] of edges) {
        pre[v] |= 1 << u;
    }
    const total = 1 << n;
    const dp = new Float64Array(total).fill(-1);
    dp[0] = 0;
    for (let mask = 0; mask < total; mask++) {
        if (dp[mask] < 0) continue;
        let pos = 1;
        for (let m = mask; m > 0; m &= m - 1) pos++;
        for (let i = 0; i < n; i++) {
            if (!((mask >> i) & 1) && (pre[i] & mask) === pre[i]) {
                const nm = mask | (1 << i);
                const val = dp[mask] + pos * score[i];
                if (val > dp[nm]) dp[nm] = val;
            }
        }
    }
    return dp[total - 1];
};
