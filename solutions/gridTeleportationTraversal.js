var minMoves = function(matrix) {
    const m = matrix.length;
    const n = matrix[0].length;
    const N = m * n;
    if (matrix[m - 1].charCodeAt(n - 1) === 35) return -1;
    if (m === 1 && n === 1) return 0;

    const portalHead = new Int32Array(26).fill(-1);
    const portalNext = new Int32Array(N);
    for (let r = 0; r < m; r++) {
        const row = matrix[r];
        const base = r * n;
        for (let c = 0; c < n; c++) {
            const ch = row.charCodeAt(c);
            if (ch >= 65 && ch <= 90) {
                const p = ch - 65;
                const idx = base + c;
                portalNext[idx] = portalHead[p];
                portalHead[p] = idx;
            }
        }
    }

    const INF = 1000000000;
    const dist = new Int32Array(N).fill(INF);
    const vis = new Uint8Array(N);
    const usedPortal = new Uint8Array(26);
    const dq = new Int32Array(2 * N + 5);
    let head = N + 2;
    let tail = N + 2;

    dist[0] = 0;
    dq[tail++] = 0;
    const target = N - 1;

    while (head < tail) {
        const idx = dq[head++];
        if (vis[idx]) continue;
        vis[idx] = 1;
        const d = dist[idx];
        if (idx === target) return d;

        const r = (idx / n) | 0;
        const c = idx - r * n;
        const ch = matrix[r].charCodeAt(c);
        if (ch >= 65 && ch <= 90) {
            const p = ch - 65;
            if (!usedPortal[p]) {
                usedPortal[p] = 1;
                for (let k = portalHead[p]; k !== -1; k = portalNext[k]) {
                    if (dist[k] > d) {
                        dist[k] = d;
                        dq[--head] = k;
                    }
                }
            }
        }

        const nd = d + 1;
        if (r > 0) {
            const nidx = idx - n;
            if (matrix[r - 1].charCodeAt(c) !== 35 && dist[nidx] > nd) {
                dist[nidx] = nd;
                dq[tail++] = nidx;
            }
        }
        if (r + 1 < m) {
            const nidx = idx + n;
            if (matrix[r + 1].charCodeAt(c) !== 35 && dist[nidx] > nd) {
                dist[nidx] = nd;
                dq[tail++] = nidx;
            }
        }
        if (c > 0) {
            const nidx = idx - 1;
            if (matrix[r].charCodeAt(c - 1) !== 35 && dist[nidx] > nd) {
                dist[nidx] = nd;
                dq[tail++] = nidx;
            }
        }
        if (c + 1 < n) {
            const nidx = idx + 1;
            if (matrix[r].charCodeAt(c + 1) !== 35 && dist[nidx] > nd) {
                dist[nidx] = nd;
                dq[tail++] = nidx;
            }
        }
    }

    return -1;
};
