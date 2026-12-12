var swimInWater = function(grid) {
    const n = grid.length;
    if (n === 1) return grid[0][0];
    const total = n * n;
    const pos = new Int32Array(total);
    for (let r = 0; r < n; r++) {
        for (let c = 0; c < n; c++) {
            pos[grid[r][c]] = r * n + c;
        }
    }
    const parent = new Int32Array(total);
    const rank = new Int32Array(total);
    const open = new Uint8Array(total);
    for (let i = 0; i < total; i++) parent[i] = i;
    const find = (x) => {
        while (parent[x] !== x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    };
    const unite = (a, b) => {
        let ra = find(a);
        let rb = find(b);
        if (ra === rb) return;
        if (rank[ra] < rank[rb]) {
            const t = ra;
            ra = rb;
            rb = t;
        }
        parent[rb] = ra;
        if (rank[ra] === rank[rb]) rank[ra]++;
    };
    const dirs = [-1, 0, 1, 0, 0, -1, 0, 1];
    for (let t = 0; t < total; t++) {
        const idx = pos[t];
        open[idx] = 1;
        const r = Math.floor(idx / n);
        const c = idx % n;
        for (let d = 0; d < 8; d += 2) {
            const nr = r + dirs[d];
            const nc = c + dirs[d + 1];
            if (nr >= 0 && nr < n && nc >= 0 && nc < n) {
                const nidx = nr * n + nc;
                if (open[nidx]) unite(idx, nidx);
            }
        }
        if (open[0] && open[total - 1] && find(0) === find(total - 1)) return t;
    }
    return total - 1;
};
