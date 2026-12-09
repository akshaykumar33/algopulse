var peopleAwareOfSecret = function(n, delay, forget) {
    const MOD = 1000000007;
    const dp = new Int32Array(n + 1);
    dp[1] = 1;
    let share = 0;
    for (let i = 2; i <= n; i++) {
        if (i - delay >= 1) {
            share = (share + dp[i - delay]) % MOD;
        }
        if (i - forget >= 1) {
            share = (share - dp[i - forget] + MOD) % MOD;
        }
        dp[i] = share;
    }
    let ans = 0;
    const start = Math.max(1, n - forget + 1);
    for (let i = start; i <= n; i++) {
        ans = (ans + dp[i]) % MOD;
    }
    return ans;
};
