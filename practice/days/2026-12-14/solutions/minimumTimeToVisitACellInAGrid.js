var minimumTime = function(grid) {
    if (grid[0][1] > 1 && grid[1][0] > 1) return -1;
    const m = grid.length;
    const n = grid[0].length;
    const mn = m * n;
    const target = mn - 1;
    const dist = new Int32Array(mn);
    dist.fill(1000000000);
    const hDist = new Int32Array(mn * 4 + 5);
    const hPos = new Int32Array(mn * 4 + 5);
    let hSize = 0;
    const push = (d, pos) => {
        let i = ++hSize;
        while (i > 1) {
            const p = i >> 1;
            if (hDist[p] <= d) break;
            hDist[i] = hDist[p];
            hPos[i] = hPos[p];
            i = p;
        }
        hDist[i] = d;
        hPos[i] = pos;
    };
    const pop = () => {
        const d = hDist[1];
        const pos = hPos[1];
        const ld = hDist[hSize];
        const lp = hPos[hSize--];
        if (hSize > 0) {
            let i = 1;
            while ((i << 1) <= hSize) {
                let c = i << 1;
                if (c + 1 <= hSize && hDist[c + 1] < hDist[c]) c++;
                if (ld <= hDist[c]) break;
                hDist[i] = hDist[c];
                hPos[i] = hPos[c];
                i = c;
            }
            hDist[i] = ld;
            hPos[i] = lp;
        }
        return [d, pos];
    };
    dist[0] = 0;
    push(0, 0);
    while (hSize > 0) {
        const top = pop();
        const t = top[0];
        const cur = top[1];
        if (t > dist[cur]) continue;
        if (cur === target) return t;
        const r = (cur / n) | 0;
        const c = cur - r * n;
        if (r > 0) {
            const nxt = cur - n;
            const g = grid[r - 1][c];
            const nt = g <= t + 1 ? t + 1 : g + ((g - t - 1) & 1);
            if (nt < dist[nxt]) {
                dist[nxt] = nt;
                push(nt, nxt);
            }
        }
        if (r + 1 < m) {
            const nxt = cur + n;
            const g = grid[r + 1][c];
            const nt = g <= t + 1 ? t + 1 : g + ((g - t - 1) & 1);
            if (nt < dist[nxt]) {
                dist[nxt] = nt;
                push(nt, nxt);
            }
        }
        if (c > 0) {
            const nxt = cur - 1;
            const g = grid[r][c - 1];
            const nt = g <= t + 1 ? t + 1 : g + ((g - t - 1) & 1);
            if (nt < dist[nxt]) {
                dist[nxt] = nt;
                push(nt, nxt);
            }
        }
        if (c + 1 < n) {
            const nxt = cur + 1;
            const g = grid[r][c + 1];
            const nt = g <= t + 1 ? t + 1 : g + ((g - t - 1) & 1);
            if (nt < dist[nxt]) {
                dist[nxt] = nt;
                push(nt, nxt);
            }
        }
    }
    return -1;
};
