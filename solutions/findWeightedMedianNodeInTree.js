var findMedian = function(n, edges, queries) {
    const adj = Array.from({ length: n }, () => []);
    for (const [u, v, w] of edges) {
        adj[u].push([v, w]);
        adj[v].push([u, w]);
    }
    const LOG = 18;
    const up = Array.from({ length: LOG }, () => new Int32Array(n));
    const depth = new Int32Array(n);
    const dist = new Float64Array(n);
    const order = [0];
    const parent = new Int32Array(n).fill(-1);
    let head = 0;
    while (head < order.length) {
        const u = order[head++];
        for (const [v, w] of adj[u]) {
            if (v !== parent[u]) {
                parent[v] = u;
                up[0][v] = u;
                depth[v] = depth[u] + 1;
                dist[v] = dist[u] + w;
                order.push(v);
            }
        }
    }
    for (let k = 1; k < LOG; k++) {
        for (let i = 0; i < n; i++) up[k][i] = up[k - 1][up[k - 1][i]];
    }
    function lca(u, v) {
        if (depth[u] < depth[v]) { const t = u; u = v; v = t; }
        let diff = depth[u] - depth[v];
        for (let k = 0; k < LOG; k++) if ((diff >> k) & 1) u = up[k][u];
        if (u === v) return u;
        for (let k = LOG - 1; k >= 0; k--) {
            if (up[k][u] !== up[k][v]) {
                u = up[k][u];
                v = up[k][v];
            }
        }
        return up[0][u];
    }
    return queries.map(([u, v]) => {
        if (u === v) return u;
        const w = lca(u, v);
        const total = dist[u] + dist[v] - 2 * dist[w];
        const half = total / 2;
        if (dist[u] - dist[w] >= half) {
            let cur = u;
            for (let k = LOG - 1; k >= 0; k--) {
                const anc = up[k][cur];
                if (depth[anc] >= depth[w] && dist[u] - dist[anc] < half) {
                    cur = anc;
                }
            }
            return dist[u] - dist[cur] >= half ? cur : up[0][cur];
        } else {
            const need = total - half;
            let cur = v;
            for (let k = LOG - 1; k >= 0; k--) {
                const anc = up[k][cur];
                if (depth[anc] >= depth[w] && dist[v] - dist[anc] <= need) {
                    cur = anc;
                }
            }
            return cur;
        }
    });
};
