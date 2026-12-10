var possibleToStamp = function(grid, stampHeight, stampWidth) {
    const m = grid.length;
    const n = grid[0].length;
    const W1 = n + 1;
    const pref = new Int32Array((m + 1) * W1);
    for (let r = 0; r < m; r++) {
        const row = grid[r];
        const base = (r + 1) * W1;
        const prev = r * W1;
        for (let c = 0; c < n; c++) {
            pref[base + c + 1] = row[c] + pref[prev + c + 1] + pref[base + c] - pref[prev + c];
        }
    }
    const W2 = n + 2;
    const diff = new Int32Array((m + 2) * W2);
    for (let r = 0; r <= m - stampHeight; r++) {
        for (let c = 0; c <= n - stampWidth; c++) {
            const r2 = r + stampHeight;
            const c2 = c + stampWidth;
            const sum = pref[r2 * W1 + c2] - pref[r * W1 + c2] - pref[r2 * W1 + c] + pref[r * W1 + c];
            if (sum === 0) {
                diff[(r + 1) * W2 + c + 1]++;
                diff[(r2 + 1) * W2 + c + 1]--;
                diff[(r + 1) * W2 + c2 + 1]--;
                diff[(r2 + 1) * W2 + c2 + 1]++;
            }
        }
    }
    for (let r = 0; r < m; r++) {
        const row = grid[r];
        const base = (r + 1) * W2;
        const prev = r * W2;
        for (let c = 0; c < n; c++) {
            const val = diff[base + c + 1] + diff[prev + c + 1] + diff[base + c] - diff[prev + c];
            diff[base + c + 1] = val;
            if (row[c] === 0 && val === 0) return false;
        }
    }
    return true;
};
