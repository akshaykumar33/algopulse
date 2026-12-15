var numPermsDISequence = function(s) {
    const n = s.length;
    const MOD = 1000000007;
    let dp = new Int32Array(n + 1);
    let ndp = new Int32Array(n + 1);
    dp[0] = 1;
    for (let i = 1; i <= n; i++) {
        if (s[i - 1] === 'I') {
            let cur = 0;
            ndp[0] = 0;
            for (let j = 1; j <= i; j++) {
                cur += dp[j - 1];
                if (cur >= MOD) cur -= MOD;
                ndp[j] = cur;
            }
        } else {
            let cur = 0;
            ndp[i] = 0;
            for (let j = i - 1; j >= 0; j--) {
                cur += dp[j];
                if (cur >= MOD) cur -= MOD;
                ndp[j] = cur;
            }
        }
        const tmp = dp;
        dp = ndp;
        ndp = tmp;
    }
    let ans = 0;
    for (let j = 0; j <= n; j++) {
        ans += dp[j];
        if (ans >= MOD) ans -= MOD;
    }
    return ans;
};
