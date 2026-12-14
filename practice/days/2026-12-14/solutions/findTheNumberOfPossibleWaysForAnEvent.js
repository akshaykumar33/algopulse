var numberOfWays = function(n, x, y) {
    const MOD = 1000000007;
    const MODN = 1000000007n;
    const maxK = n < x ? n : x;
    let dp = new Int32Array(maxK + 1);
    let ndp = new Int32Array(maxK + 1);
    dp[0] = 1;
    for (let i = 1; i <= n; i++) {
        const lim = i < maxK ? i : maxK;
        ndp[0] = 0;
        for (let j = 1; j <= lim; j++) {
            const val = (j * dp[j] + (x - j + 1) * dp[j - 1]) % MOD;
            ndp[j] = val;
        }
        const tmp = dp;
        dp = ndp;
        ndp = tmp;
    }
    let ans = 0n;
    let yPow = 1n;
    const yb = BigInt(y);
    for (let j = 1; j <= maxK; j++) {
        yPow = (yPow * yb) % MODN;
        ans = (ans + BigInt(dp[j]) * yPow) % MODN;
    }
    return Number(ans);
};
