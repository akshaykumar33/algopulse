var numberOfArrays = function(s, k) {
    const MOD = 1000000007;
    const n = s.length;
    const dp = new Int32Array(n + 1);
    dp[n] = 1;
    for (let i = n - 1; i >= 0; i--) {
        if (s.charCodeAt(i) === 48) continue;
        let num = 0;
        let ways = 0;
        for (let j = i; j < n; j++) {
            num = num * 10 + (s.charCodeAt(j) - 48);
            if (num > k) break;
            ways += dp[j + 1];
            if (ways >= MOD) ways -= MOD;
        }
        dp[i] = ways;
    }
    return dp[0];
};
