var specialNodes = function(n, edges, x, y, z) {
    const m = edges.length;
    const head = new Int32Array(n).fill(-1);
    const to = new Int32Array(2 * m);
    const nxt = new Int32Array(2 * m);
    let ec = 0;
    for (let i = 0; i < m; i++) {
        const u = edges[i][0];
        const v = edges[i][1];
        to[ec] = v;
        nxt[ec] = head[u];
        head[u] = ec++;
        to[ec] = u;
        nxt[ec] = head[v];
        head[v] = ec++;
    }

    const q = new Int32Array(n);
    const bfs = (src) => {
        const dist = new Int32Array(n).fill(-1);
        let qh = 0;
        let qt = 0;
        dist[src] = 0;
        q[qt++] = src;
        while (qh < qt) {
            const u = q[qh++];
            const d = dist[u] + 1;
            for (let e = head[u]; e !== -1; e = nxt[e]) {
                const v = to[e];
                if (dist[v] === -1) {
                    dist[v] = d;
                    q[qt++] = v;
                }
            }
        }
        return dist;
    };

    const dx = bfs(x);
    const dy = bfs(y);
    const dz = bfs(z);

    let ans = 0;
    for (let u = 0; u < n; u++) {
        const a2 = dx[u] * dx[u];
        const b2 = dy[u] * dy[u];
        const c2 = dz[u] * dz[u];
        if (a2 + b2 === c2 || a2 + c2 === b2 || b2 + c2 === a2) {
            ans++;
        }
    }
    return ans;
};
