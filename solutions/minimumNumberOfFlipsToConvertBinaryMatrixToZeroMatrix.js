var minFlips = function(mat) {
    const m = mat.length;
    const n = mat[0].length;
    const total = m * n;
    let start = 0;
    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            if (mat[r][c]) start |= 1 << (r * n + c);
        }
    }
    if (start === 0) return 0;
    const flips = new Int32Array(total);
    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            const idx = r * n + c;
            let mask = 1 << idx;
            if (r > 0) mask |= 1 << (idx - n);
            if (r + 1 < m) mask |= 1 << (idx + n);
            if (c > 0) mask |= 1 << (idx - 1);
            if (c + 1 < n) mask |= 1 << (idx + 1);
            flips[idx] = mask;
        }
    }
    const size = 1 << total;
    const dist = new Int32Array(size).fill(-1);
    const q = new Int32Array(size);
    let head = 0;
    let tail = 0;
    dist[start] = 0;
    q[tail++] = start;
    while (head < tail) {
        const cur = q[head++];
        const d = dist[cur] + 1;
        for (let i = 0; i < total; i++) {
            const nxt = cur ^ flips[i];
            if (nxt === 0) return d;
            if (dist[nxt] === -1) {
                dist[nxt] = d;
                q[tail++] = nxt;
            }
        }
    }
    return -1;
};
