var countGoodArrays = function(nums) {
    const MOD = 1000000007;
    const n = nums.length;
    let dp = new Float64Array(102);
    let ndp = new Float64Array(102);
    let prev = nums[0];
    for (let v = 1; v <= prev; v++) dp[v] = 1;
    for (let i = 1; i < n; i++) {
        const cur = nums[i];
        const lim = cur < prev + 1 ? cur : prev + 1;
        for (let v = 1; v <= lim; v++) {
            ndp[v] = (dp[v - 1] + dp[v] + dp[v + 1]) % MOD;
        }
        for (let v = lim + 1; v <= cur; v++) ndp[v] = 0;
        for (let v = 1; v <= prev; v++) dp[v] = 0;
        const tmp = dp;
        dp = ndp;
        ndp = tmp;
        prev = cur;
    }
    let ans = 0;
    for (let v = 1; v <= prev; v++) {
        ans += dp[v];
        if (ans >= MOD) ans -= MOD;
    }
    return ans;
};
