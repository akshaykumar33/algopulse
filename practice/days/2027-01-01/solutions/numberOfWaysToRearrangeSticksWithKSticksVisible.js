var rearrangeSticks = function(n, k) {
    const MOD = 1000000007;
    const dp = new Float64Array(k + 1);
    dp[0] = 1;
    for (let i = 1; i <= n; i++) {
        const limit = i < k ? i : k;
        for (let j = limit; j >= 1; j--) {
            dp[j] = (dp[j - 1] + (i - 1) * dp[j]) % MOD;
        }
        dp[0] = 0;
    }
    return dp[k];
};
