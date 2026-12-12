var numWays = function(steps, arrLen) {
    const MOD = 1000000007;
    const maxPos = Math.min(arrLen - 1, steps >> 1);
    let dp = new Int32Array(maxPos + 1);
    let ndp = new Int32Array(maxPos + 1);
    dp[0] = 1;

    for (let s = 1; s <= steps; s++) {
        for (let j = 0; j <= maxPos; j++) {
            let ways = dp[j];
            if (j > 0) ways += dp[j - 1];
            if (j < maxPos) ways += dp[j + 1];
            ndp[j] = ways % MOD;
        }
        const tmp = dp;
        dp = ndp;
        ndp = tmp;
    }

    return dp[0];
};
