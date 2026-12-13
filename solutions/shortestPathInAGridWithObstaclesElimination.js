var shortestPath = function(grid, k) {
    const m = grid.length;
    const n = grid[0].length;
    if (m === 1 && n === 1) return 0;
    if (k >= m + n - 3) return m + n - 2;
    const mn = m * n;
    const maxRem = new Int32Array(mn).fill(-1);
    const maxQ = mn * (k + 2);
    const qr = new Int32Array(maxQ);
    const qc = new Int32Array(maxQ);
    const qrem = new Int32Array(maxQ);
    const qd = new Int32Array(maxQ);
    let head = 0;
    let tail = 0;
    qr[tail] = 0;
    qc[tail] = 0;
    qrem[tail] = k;
    qd[tail] = 0;
    tail++;
    maxRem[0] = k;
    const dr = [-1, 1, 0, 0];
    const dc = [0, 0, -1, 1];
    while (head < tail) {
        const r = qr[head];
        const c = qc[head];
        const rem = qrem[head];
        const d = qd[head];
        head++;
        for (let dir = 0; dir < 4; dir++) {
            const nr = r + dr[dir];
            const nc = c + dc[dir];
            if (nr < 0 || nr >= m || nc < 0 || nc >= n) continue;
            if (nr === m - 1 && nc === n - 1) return d + 1;
            const nrem = rem - grid[nr][nc];
            if (nrem < 0) continue;
            const idx = nr * n + nc;
            if (nrem > maxRem[idx]) {
                maxRem[idx] = nrem;
                qr[tail] = nr;
                qc[tail] = nc;
                qrem[tail] = nrem;
                qd[tail] = d + 1;
                tail++;
            }
        }
    }
    return -1;
};
