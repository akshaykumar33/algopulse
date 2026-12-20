var maxConsistentColumns = function(grid, limit) {
    const m = grid.length;
    const n = grid[0].length;
    const dp = new Int32Array(n);
    let ans = 1;
    for (let j = 0; j < n; j++) {
        let best = 1;
        for (let p = 0; p < j; p++) {
            if (dp[p] + 1 <= best) continue;
            let ok = true;
            for (let i = 0; i < m; i++) {
                const d = grid[i][j] - grid[i][p];
                if (d > limit || d < -limit) {
                    ok = false;
                    break;
                }
            }
            if (ok) best = dp[p] + 1;
        }
        dp[j] = best;
        if (best > ans) ans = best;
    }
    return ans;
};
