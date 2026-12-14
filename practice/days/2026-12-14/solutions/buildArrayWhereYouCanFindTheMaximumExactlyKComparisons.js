var numOfArrays = function(n, m, k) {
    const MOD = 1000000007;
    if (k === 0 || k > m || k > n) return 0;
    const stride = k + 1;
    let dp = new Int32Array((m + 1) * stride);
    let ndp = new Int32Array((m + 1) * stride);
    for (let j = 1; j <= m; j++) dp[j * stride + 1] = 1;
    for (let i = 2; i <= n; i++) {
        ndp.fill(0);
        const maxC = i < k ? i : k;
        for (let c = 1; c <= maxC; c++) {
            let pref = 0;
            for (let j = 1; j <= m; j++) {
                const idx = j * stride + c;
                let ways = (j * dp[idx]) % MOD;
                if (c > 1) {
                    ways += pref;
                    if (ways >= MOD) ways -= MOD;
                    pref += dp[j * stride + (c - 1)];
                    if (pref >= MOD) pref -= MOD;
                }
                ndp[idx] = ways;
            }
        }
        const tmp = dp;
        dp = ndp;
        ndp = tmp;
    }
    let ans = 0;
    for (let j = 1; j <= m; j++) {
        ans += dp[j * stride + k];
        if (ans >= MOD) ans -= MOD;
    }
    return ans;
};
