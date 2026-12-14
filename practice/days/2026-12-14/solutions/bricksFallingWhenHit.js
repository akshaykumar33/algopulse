var hitBricks = function(grid, hits) {
    const m = grid.length;
    const n = grid[0].length;
    const total = m * n;
    const g = new Uint8Array(total);
    for (let r = 0; r < m; r++) {
        const row = grid[r];
        const off = r * n;
        for (let c = 0; c < n; c++) {
            g[off + c] = row[c];
        }
    }
    const hLen = hits.length;
    const wasBrick = new Uint8Array(hLen);
    for (let i = 0; i < hLen; i++) {
        const r = hits[i][0];
        const c = hits[i][1];
        const idx = r * n + c;
        if (g[idx] === 1) {
            g[idx] = 0;
            wasBrick[i] = 1;
        }
    }
    const parent = new Int32Array(total + 1);
    const sz = new Int32Array(total + 1);
    for (let i = 0; i <= total; i++) {
        parent[i] = i;
        sz[i] = 1;
    }
    const find = (x) => {
        while (parent[x] !== x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    };
    const union = (a, b) => {
        let ra = find(a);
        let rb = find(b);
        if (ra === rb) return;
        if (sz[ra] < sz[rb]) {
            const tmp = ra;
            ra = rb;
            rb = tmp;
        }
        parent[rb] = ra;
        sz[ra] += sz[rb];
    };
    const TOP = total;
    for (let r = 0; r < m; r++) {
        const off = r * n;
        for (let c = 0; c < n; c++) {
            const idx = off + c;
            if (g[idx] === 1) {
                if (r === 0) union(idx, TOP);
                if (r > 0 && g[idx - n] === 1) union(idx, idx - n);
                if (c > 0 && g[idx - 1] === 1) union(idx, idx - 1);
            }
        }
    }
    const res = new Array(hLen);
    for (let i = hLen - 1; i >= 0; i--) {
        if (wasBrick[i] === 0) {
            res[i] = 0;
            continue;
        }
        const r = hits[i][0];
        const c = hits[i][1];
        const idx = r * n + c;
        const prevTop = sz[find(TOP)];
        g[idx] = 1;
        if (r === 0) union(idx, TOP);
        if (r > 0 && g[idx - n] === 1) union(idx, idx - n);
        if (r + 1 < m && g[idx + n] === 1) union(idx, idx + n);
        if (c > 0 && g[idx - 1] === 1) union(idx, idx - 1);
        if (c + 1 < n && g[idx + 1] === 1) union(idx, idx + 1);
        const newTop = sz[find(TOP)];
        const diff = newTop - prevTop - 1;
        res[i] = diff > 0 ? diff : 0;
    }
    return res;
};
