var subsequencePairCount = function(nums) {
    const MOD = 1000000007;
    let mx = 0;
    for (const x of nums) if (x > mx) mx = x;
    const gTab = Array.from({ length: mx + 1 }, () => new Int32Array(mx + 1));
    for (let i = 0; i <= mx; i++) {
        for (let j = i; j <= mx; j++) {
            let a = i, b = j;
            while (b !== 0) { const t = a % b; a = b; b = t; }
            gTab[i][j] = gTab[j][i] = a;
        }
    }
    const W = mx + 1;
    let dp = new Int32Array(W * W);
    dp[0] = 1;
    for (const x of nums) {
        const ndp = dp.slice();
        for (let g1 = 0; g1 <= mx; g1++) {
            const ng1 = gTab[g1][x];
            for (let g2 = 0; g2 <= mx; g2++) {
                const cur = dp[g1 * W + g2];
                if (cur === 0) continue;
                const i1 = ng1 * W + g2;
                ndp[i1] = (ndp[i1] + cur) % MOD;
                const i2 = g1 * W + gTab[g2][x];
                ndp[i2] = (ndp[i2] + cur) % MOD;
            }
        }
        dp = ndp;
    }
    let ans = 0;
    for (let g = 1; g <= mx; g++) ans = (ans + dp[g * W + g]) % MOD;
    return ans;
};
