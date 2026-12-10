var cherryPickup = function(grid) {
    const rows = grid.length;
    const cols = grid[0].length;
    let dp = new Int32Array(cols * cols).fill(-1);
    let ndp = new Int32Array(cols * cols).fill(-1);
    dp[cols - 1] = grid[0][0] + grid[0][cols - 1];
    for (let r = 1; r < rows; r++) {
        ndp.fill(-1);
        const row = grid[r];
        for (let c1 = 0; c1 < cols; c1++) {
            const minP1 = c1 > 0 ? c1 - 1 : 0;
            const maxP1 = c1 + 1 < cols ? c1 + 1 : cols - 1;
            for (let c2 = c1; c2 < cols; c2++) {
                const minP2 = c2 > 0 ? c2 - 1 : 0;
                const maxP2 = c2 + 1 < cols ? c2 + 1 : cols - 1;
                let best = -1;
                for (let p1 = minP1; p1 <= maxP1; p1++) {
                    const base = p1 * cols;
                    for (let p2 = minP2; p2 <= maxP2; p2++) {
                        const prev = p1 <= p2 ? dp[base + p2] : dp[p2 * cols + p1];
                        if (prev > best) best = prev;
                    }
                }
                if (best !== -1) {
                    ndp[c1 * cols + c2] = best + row[c1] + (c1 === c2 ? 0 : row[c2]);
                }
            }
        }
        const tmp = dp;
        dp = ndp;
        ndp = tmp;
    }
    let ans = 0;
    for (let i = 0; i < dp.length; i++) {
        if (dp[i] > ans) ans = dp[i];
    }
    return ans;
};
