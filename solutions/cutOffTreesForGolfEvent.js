var cutOffTree = function(forest) {
    const m = forest.length;
    const n = forest[0].length;
    if (forest[0][0] === 0) return -1;
    const trees = [];
    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            if (forest[r][c] > 1) trees.push([forest[r][c], r, c]);
        }
    }
    trees.sort((a, b) => a[0] - b[0]);
    const vis = new Int32Array(m * n);
    const q = new Int32Array(m * n);
    const dist = new Int32Array(m * n);
    let tag = 0;
    const bfs = (sr, sc, tr, tc) => {
        if (sr === tr && sc === tc) return 0;
        tag++;
        let head = 0;
        let tail = 0;
        const start = sr * n + sc;
        const target = tr * n + tc;
        q[tail++] = start;
        vis[start] = tag;
        dist[start] = 0;
        while (head < tail) {
            const cur = q[head++];
            const d = dist[cur] + 1;
            const r = (cur / n) | 0;
            const c = cur - r * n;
            if (r > 0 && forest[r - 1][c] !== 0) {
                const nxt = cur - n;
                if (nxt === target) return d;
                if (vis[nxt] !== tag) {
                    vis[nxt] = tag;
                    dist[nxt] = d;
                    q[tail++] = nxt;
                }
            }
            if (r + 1 < m && forest[r + 1][c] !== 0) {
                const nxt = cur + n;
                if (nxt === target) return d;
                if (vis[nxt] !== tag) {
                    vis[nxt] = tag;
                    dist[nxt] = d;
                    q[tail++] = nxt;
                }
            }
            if (c > 0 && forest[r][c - 1] !== 0) {
                const nxt = cur - 1;
                if (nxt === target) return d;
                if (vis[nxt] !== tag) {
                    vis[nxt] = tag;
                    dist[nxt] = d;
                    q[tail++] = nxt;
                }
            }
            if (c + 1 < n && forest[r][c + 1] !== 0) {
                const nxt = cur + 1;
                if (nxt === target) return d;
                if (vis[nxt] !== tag) {
                    vis[nxt] = tag;
                    dist[nxt] = d;
                    q[tail++] = nxt;
                }
            }
        }
        return -1;
    };
    let sr = 0;
    let sc = 0;
    let ans = 0;
    for (let i = 0; i < trees.length; i++) {
        const tr = trees[i][1];
        const tc = trees[i][2];
        const d = bfs(sr, sc, tr, tc);
        if (d === -1) return -1;
        ans += d;
        sr = tr;
        sc = tc;
    }
    return ans;
};
