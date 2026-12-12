var dieSimulator = function(n, rollMax) {
    const MOD = 1000000007;
    const dp = Array.from({ length: n + 1 }, () => new Int32Array(6));
    const total = new Int32Array(n + 1);
    total[0] = 1;

    for (let i = 1; i <= n; i++) {
        let sum = 0;
        for (let j = 0; j < 6; j++) {
            let ways = total[i - 1];
            const k = rollMax[j] + 1;
            if (i >= k) {
                ways = (ways - total[i - k] + dp[i - k][j]) % MOD;
                if (ways < 0) ways += MOD;
            }
            dp[i][j] = ways;
            sum += ways;
            if (sum >= MOD) sum -= MOD;
        }
        total[i] = sum;
    }

    return total[n];
};
