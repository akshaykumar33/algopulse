var minStepsToTarget = function(grid, target) {
    const m = grid.length;
    const n = grid[0].length;
    const dist = new Int32Array(m * n).fill(-1);
    const qr = new Int32Array(m * n);
    const qc = new Int32Array(m * n);
    let head = 0, tail = 0;
    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            const mask = grid[r][c];
            const enter =
                (r === 0 && (mask & 1)) ||
                (c === n - 1 && (mask & 2)) ||
                (r === m - 1 && (mask & 4)) ||
                (c === 0 && (mask & 8));
            if (enter) {
                dist[r * n + c] = 1;
                qr[tail] = r;
                qc[tail++] = c;
            }
        }
    }
    const dr = [-1, 0, 1, 0];
    const dc = [0, 1, 0, -1];
    while (head < tail) {
        const r = qr[head];
        const c = qc[head++];
        const d = dist[r * n + c];
        if (r === target[0] && c === target[1]) return d;
        const mask = grid[r][c];
        for (let dir = 0; dir < 4; dir++) {
            if (((mask >> dir) & 1) === 0) continue;
            const nr = r + dr[dir];
            const nc = c + dc[dir];
            if (nr >= 0 && nr < m && nc >= 0 && nc < n) {
                const idx = nr * n + nc;
                if (dist[idx] === -1) {
                    dist[idx] = d + 1;
                    qr[tail] = nr;
                    qc[tail++] = nc;
                }
            }
        }
    }
    return -1;
};
