var numberOfPaths = function(grid, k) {
    const MOD = 1000000007;
    const m = grid.length;
    const n = grid[0].length;
    let prev = new Int32Array(n * k);
    let curr = new Int32Array(n * k);
    for (let r = 0; r < m; r++) {
        curr.fill(0);
        const row = grid[r];
        for (let c = 0; c < n; c++) {
            const rem = row[c] % k;
            const base = c * k;
            if (r === 0 && c === 0) {
                curr[rem] = 1;
                continue;
            }
            const left = base - k;
            for (let s = 0; s < k; s++) {
                let ns = s + rem;
                if (ns >= k) ns -= k;
                let val = 0;
                if (r > 0) val += prev[base + s];
                if (c > 0) val += curr[left + s];
                if (val >= MOD) val -= MOD;
                curr[base + ns] = val;
            }
        }
        const tmp = prev;
        prev = curr;
        curr = tmp;
    }
    return prev[(n - 1) * k];
};
