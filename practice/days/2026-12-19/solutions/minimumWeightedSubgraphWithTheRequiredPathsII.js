var minimumWeight = function(edges, queries) {
    const n = edges.length + 1;
    const adj = Array.from({ length: n }, () => []);
    for (const [u, v, w] of edges) {
        adj[u].push([v, w]);
        adj[v].push([u, w]);
    }
    const LOG = 17;
    const up = Array.from({ length: LOG }, () => new Int32Array(n));
    const depth = new Int32Array(n);
    const dist = new Float64Array(n);
    const parent = new Int32Array(n).fill(-1);
    const order = [0];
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
            if (up[k][u] !== up[k][v]) { u = up[k][u]; v = up[k][v]; }
        }
        return up[0][u];
    }
    function d(u, v) {
        const w = lca(u, v);
        return dist[u] + dist[v] - 2 * dist[w];
    }
    return queries.map(([s1, s2, dest]) => (d(s1, s2) + d(s2, dest) + d(s1, dest)) / 2);
};
