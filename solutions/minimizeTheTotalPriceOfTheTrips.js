var minimumTotalPrice = function(n, edges, price, trips) {
    const adj = Array.from({ length: n }, () => []);
    for (const [u, v] of edges) {
        adj[u].push(v);
        adj[v].push(u);
    }
    const cnt = new Int32Array(n);
    const parent = new Int32Array(n);
    for (const [s, e] of trips) {
        parent.fill(-1);
        const q = [s];
        parent[s] = -2;
        let head = 0;
        while (head < q.length) {
            const u = q[head++];
            if (u === e) break;
            for (const v of adj[u]) {
                if (parent[v] === -1) {
                    parent[v] = u;
                    q.push(v);
                }
            }
        }
        for (let cur = e; cur !== -2; cur = parent[cur]) cnt[cur]++;
    }
    parent.fill(-1);
    const order = [0];
    let head = 0;
    while (head < order.length) {
        const u = order[head++];
        for (const v of adj[u]) {
            if (v !== parent[u]) {
                parent[v] = u;
                order.push(v);
            }
        }
    }
    const full = new Int32Array(n);
    const half = new Int32Array(n);
    for (let i = n - 1; i >= 0; i--) {
        const u = order[i];
        let f = price[u] * cnt[u];
        let h = ((price[u] >> 1) * cnt[u]);
        for (const v of adj[u]) {
            if (v === parent[u]) continue;
            f += Math.min(full[v], half[v]);
            h += full[v];
        }
        full[u] = f;
        half[u] = h;
    }
    return Math.min(full[0], half[0]);
};
