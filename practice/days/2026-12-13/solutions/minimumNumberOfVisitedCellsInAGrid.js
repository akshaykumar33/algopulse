var minimumVisitedCells = function(grid) {
    const m = grid.length;
    const n = grid[0].length;
    if (m === 1 && n === 1) return 1;
    const colStride = n + 1;
    const rowStride = m + 1;
    const nextCol = new Int32Array(m * colStride);
    const nextRow = new Int32Array(n * rowStride);
    for (let r = 0; r < m; r++) {
        const base = r * colStride;
        for (let c = 0; c <= n; c++) nextCol[base + c] = c;
    }
    for (let c = 0; c < n; c++) {
        const base = c * rowStride;
        for (let r = 0; r <= m; r++) nextRow[base + r] = r;
    }
    const findCol = (r, x) => {
        const base = r * colStride;
        let root = x;
        while (nextCol[base + root] !== root) root = nextCol[base + root];
        let cur = x;
        while (cur !== root) {
            const nxt = nextCol[base + cur];
            nextCol[base + cur] = root;
            cur = nxt;
        }
        return root;
    };
    const findRow = (c, x) => {
        const base = c * rowStride;
        let root = x;
        while (nextRow[base + root] !== root) root = nextRow[base + root];
        let cur = x;
        while (cur !== root) {
            const nxt = nextRow[base + cur];
            nextRow[base + cur] = root;
            cur = nxt;
        }
        return root;
    };
    const mn = m * n;
    const qr = new Int32Array(mn);
    const qc = new Int32Array(mn);
    const qd = new Int32Array(mn);
    let head = 0;
    let tail = 0;
    qr[tail] = 0;
    qc[tail] = 0;
    qd[tail] = 1;
    tail++;
    nextCol[0] = 1;
    nextRow[0] = 1;
    while (head < tail) {
        const r = qr[head];
        const c = qc[head];
        const d = qd[head];
        head++;
        const step = grid[r][c];
        if (step === 0) continue;
        const limC = c + step < n - 1 ? c + step : n - 1;
        let nc = findCol(r, c + 1);
        while (nc <= limC) {
            if (r === m - 1 && nc === n - 1) return d + 1;
            qr[tail] = r;
            qc[tail] = nc;
            qd[tail] = d + 1;
            tail++;
            nextCol[r * colStride + nc] = findCol(r, nc + 1);
            nextRow[nc * rowStride + r] = findRow(nc, r + 1);
            nc = findCol(r, nc);
        }
        const limR = r + step < m - 1 ? r + step : m - 1;
        let nr = findRow(c, r + 1);
        while (nr <= limR) {
            if (nr === m - 1 && c === n - 1) return d + 1;
            qr[tail] = nr;
            qc[tail] = c;
            qd[tail] = d + 1;
            tail++;
            nextCol[nr * colStride + c] = findCol(nr, c + 1);
            nextRow[c * rowStride + nr] = findRow(c, nr + 1);
            nr = findRow(c, nr);
        }
    }
    return -1;
};
