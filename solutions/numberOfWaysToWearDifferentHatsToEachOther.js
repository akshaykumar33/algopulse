var numberWays = function(hats) {
    const n = hats.length;
    const MOD = 1000000007;
    const byHat = Array.from({ length: 41 }, () => []);
    for (let i = 0; i < n; i++) {
        for (const h of hats[i]) byHat[h].push(i);
    }
    const full = 1 << n;
    const dp = new Int32Array(full);
    dp[0] = 1;
    for (let h = 1; h <= 40; h++) {
        if (byHat[h].length === 0) continue;
        for (let mask = full - 1; mask >= 0; mask--) {
            if (dp[mask] === 0) continue;
            for (const p of byHat[h]) {
                if (!((mask >> p) & 1)) {
                    const nm = mask | (1 << p);
                    dp[nm] = (dp[nm] + dp[mask]) % MOD;
                }
            }
        }
    }
    return dp[full - 1];
};
