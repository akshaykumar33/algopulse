var cherryPickup = function(grid) {
    const n = grid.length;
    const NEG = -1e9;
    let dp = Array.from({ length: n }, () => new Int32Array(n).fill(NEG));
    dp[0][0] = grid[0][0];
    for (let t = 1; t <= 2 * n - 2; t++) {
        const ndp = Array.from({ length: n }, () => new Int32Array(n).fill(NEG));
        const rMin = Math.max(0, t - (n - 1));
        const rMax = Math.min(n - 1, t);
        for (let r1 = rMin; r1 <= rMax; r1++) {
            const c1 = t - r1;
            if (grid[r1][c1] === -1) continue;
            for (let r2 = rMin; r2 <= rMax; r2++) {
                const c2 = t - r2;
                if (grid[r2][c2] === -1) continue;
                let best = dp[r1][r2];
                if (r1 > 0 && dp[r1 - 1][r2] > best) best = dp[r1 - 1][r2];
                if (r2 > 0 && dp[r1][r2 - 1] > best) best = dp[r1][r2 - 1];
                if (r1 > 0 && r2 > 0 && dp[r1 - 1][r2 - 1] > best) best = dp[r1 - 1][r2 - 1];
                if (best < 0) continue;
                ndp[r1][r2] = best + grid[r1][c1] + (r1 !== r2 ? grid[r2][c2] : 0);
            }
        }
        dp = ndp;
    }
    return Math.max(0, dp[n - 1][n - 1]);
};
