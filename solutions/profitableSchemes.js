var profitableSchemes = function(n, minProfit, group, profit) {
    const MOD = 1000000007;
    const stride = minProfit + 1;
    const dp = new Int32Array((n + 1) * stride);
    dp[0] = 1;
    for (let i = 0; i < group.length; i++) {
        const g = group[i];
        const pr = profit[i];
        if (g > n) continue;
        for (let j = n; j >= g; j--) {
            const baseCur = j * stride;
            const basePrev = (j - g) * stride;
            for (let p = minProfit; p >= 0; p--) {
                const ways = dp[basePrev + p];
                if (ways === 0) continue;
                const np = p + pr >= minProfit ? minProfit : p + pr;
                let s = dp[baseCur + np] + ways;
                if (s >= MOD) s -= MOD;
                dp[baseCur + np] = s;
            }
        }
    }
    let ans = 0;
    for (let j = 0; j <= n; j++) {
        ans += dp[j * stride + minProfit];
        if (ans >= MOD) ans -= MOD;
    }
    return ans;
};
