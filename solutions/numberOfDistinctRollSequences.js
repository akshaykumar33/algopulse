var distinctSequences = function(n) {
    if (n === 1) return 6;
    const MOD = 1000000007;
    const valid = [
        [0, 1, 1, 1, 1, 1],
        [1, 0, 1, 0, 1, 0],
        [1, 1, 0, 1, 1, 0],
        [1, 0, 1, 0, 1, 0],
        [1, 1, 1, 1, 0, 1],
        [1, 0, 0, 0, 1, 0]
    ];
    let dp = new Int32Array(36);
    let ndp = new Int32Array(36);
    for (let a = 0; a < 6; a++) {
        for (let b = 0; b < 6; b++) {
            if (valid[a][b]) dp[a * 6 + b] = 1;
        }
    }
    for (let step = 3; step <= n; step++) {
        ndp.fill(0);
        for (let a = 0; a < 6; a++) {
            for (let b = 0; b < 6; b++) {
                const ways = dp[a * 6 + b];
                if (ways === 0) continue;
                for (let c = 0; c < 6; c++) {
                    if (c !== a && valid[b][c]) {
                        const idx = b * 6 + c;
                        let s = ndp[idx] + ways;
                        if (s >= MOD) s -= MOD;
                        ndp[idx] = s;
                    }
                }
            }
        }
        const tmp = dp;
        dp = ndp;
        ndp = tmp;
    }
    let ans = 0;
    for (let i = 0; i < 36; i++) {
        ans += dp[i];
        if (ans >= MOD) ans -= MOD;
    }
    return ans;
};
