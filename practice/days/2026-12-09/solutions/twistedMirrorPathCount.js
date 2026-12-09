var uniquePaths = function(grid) {
    const MOD = 1000000007;
    const m = grid.length;
    const n = grid[0].length;
    let cur0 = new Int32Array(n);
    let cur1 = new Int32Array(n);
    let nxt0 = new Int32Array(n);
    let nxt1 = new Int32Array(n);
    for (let i = 0; i < m; i++) {
        nxt0.fill(0);
        nxt1.fill(0);
        for (let j = 0; j < n; j++) {
            const d0 = cur0[j];
            const d1 = cur1[j];
            if (grid[i][j] === 0) {
                let w = d0 + d1;
                if (i === 0 && j === 0) w += 1;
                if (w >= MOD) w -= MOD;
                if (j + 1 < n) {
                    let v = cur0[j + 1] + w;
                    if (v >= MOD) v -= MOD;
                    cur0[j + 1] = v;
                }
                if (i + 1 < m) {
                    let v = nxt1[j] + w;
                    if (v >= MOD) v -= MOD;
                    nxt1[j] = v;
                }
            } else {
                if (i + 1 < m && d0 > 0) {
                    let v = nxt1[j] + d0;
                    if (v >= MOD) v -= MOD;
                    nxt1[j] = v;
                }
                if (j + 1 < n && d1 > 0) {
                    let v = cur0[j + 1] + d1;
                    if (v >= MOD) v -= MOD;
                    cur0[j + 1] = v;
                }
            }
        }
        if (i < m - 1) {
            const t0 = cur0;
            cur0 = nxt0;
            nxt0 = t0;
            const t1 = cur1;
            cur1 = nxt1;
            nxt1 = t1;
        }
    }
    return (cur0[n - 1] + cur1[n - 1]) % MOD;
};
