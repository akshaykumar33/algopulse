var maxScore = function(grid) {
    const r = grid.length, c = grid[0].length;
    const valRows = Array.from({ length: 101 }, () => 0);
    for (let i = 0; i < r; i++) {
        for (let j = 0; j < c; j++) {
            valRows[grid[i][j]] |= 1 << i;
        }
    }
    const full = 1 << r;
    const dp = new Int32Array(full).fill(-1);
    dp[0] = 0;
    for (let v = 100; v >= 1; v--) {
        const rows = valRows[v];
        if (rows === 0) continue;
        for (let mask = full - 1; mask >= 0; mask--) {
            if (dp[mask] < 0) continue;
            let avail = rows & ~mask;
            while (avail) {
                const lsb = avail & -avail;
                const nm = mask | lsb;
                if (dp[mask] + v > dp[nm]) dp[nm] = dp[mask] + v;
                avail ^= lsb;
            }
        }
    }
    let ans = 0;
    for (let mask = 0; mask < full; mask++) {
        if (dp[mask] > ans) ans = dp[mask];
    }
    return ans;
};
