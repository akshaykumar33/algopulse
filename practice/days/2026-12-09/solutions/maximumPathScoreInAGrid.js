var maxPathScore = function(grid, k) {
    const m = grid.length;
    const n = grid[0].length;
    const K = Math.min(k, m + n - 1);
    const stride = K + 1;
    let prev = new Int32Array(n * stride);
    let cur = new Int32Array(n * stride);
    prev.fill(-1);
    cur.fill(-1);
    for (let i = 0; i < m; i++) {
        cur.fill(-1);
        for (let j = 0; j < n; j++) {
            const val = grid[i][j];
            const cost = val > 0 ? 1 : 0;
            const base = j * stride;
            if (i === 0 && j === 0) {
                if (cost <= K) cur[base + cost] = val;
                continue;
            }
            const maxC = Math.min(K, i + j);
            for (let c = cost; c <= maxC; c++) {
                const pc = c - cost;
                let best = -1;
                if (i > 0) {
                    const v = prev[base + pc];
                    if (v > best) best = v;
                }
                if (j > 0) {
                    const v = cur[base - stride + pc];
                    if (v > best) best = v;
                }
                if (best !== -1) cur[base + c] = best + val;
            }
        }
        const tmp = prev;
        prev = cur;
        cur = tmp;
    }
    let ans = -1;
    const lastBase = (n - 1) * stride;
    for (let c = 0; c <= K; c++) {
        if (prev[lastBase + c] > ans) ans = prev[lastBase + c];
    }
    return ans;
};
