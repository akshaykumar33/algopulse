var countPathsWithXorValue = function(grid, k) {
    const MOD = 1000000007;
    const m = grid.length;
    const n = grid[0].length;
    let dp = new Int32Array(n * 16);
    let ndp = new Int32Array(n * 16);
    dp[grid[0][0]] = 1;
    for (let c = 1; c < n; c++) {
        const val = grid[0][c];
        const prev = (c - 1) * 16;
        const cur = c * 16;
        for (let x = 0; x < 16; x++) {
            dp[cur + (x ^ val)] = dp[prev + x];
        }
    }
    for (let r = 1; r < m; r++) {
        ndp.fill(0);
        for (let c = 0; c < n; c++) {
            const val = grid[r][c];
            const cur = c * 16;
            const left = (c - 1) * 16;
            for (let x = 0; x < 16; x++) {
                let ways = dp[cur + x];
                if (c > 0) {
                    ways += ndp[left + x];
                    if (ways >= MOD) ways -= MOD;
                }
                if (ways > 0) {
                    const t = cur + (x ^ val);
                    ndp[t] += ways;
                    if (ndp[t] >= MOD) ndp[t] -= MOD;
                }
            }
        }
        const tmp = dp; dp = ndp; ndp = tmp;
    }
    return dp[(n - 1) * 16 + k];
};
