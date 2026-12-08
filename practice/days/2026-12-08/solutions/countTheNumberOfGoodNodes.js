var countGoodNodes = function(edges) {
    const n = edges.length + 1;
    const adj = Array.from({ length: n }, () => []);
    for (let i = 0; i < edges.length; i++) {
        adj[edges[i][0]].push(edges[i][1]);
        adj[edges[i][1]].push(edges[i][0]);
    }
    const parent = new Int32Array(n).fill(-1);
    const order = [0];
    for (let i = 0; i < order.length; i++) {
        const u = order[i];
        const list = adj[u];
        for (let j = 0; j < list.length; j++) {
            const v = list[j];
            if (v !== parent[u]) {
                parent[v] = u;
                order.push(v);
            }
        }
    }
    const sz = new Int32Array(n).fill(1);
    let good = 0;
    for (let i = n - 1; i >= 0; i--) {
        const u = order[i];
        const list = adj[u];
        let firstSz = -1;
        let ok = true;
        for (let j = 0; j < list.length; j++) {
            const v = list[j];
            if (v === parent[u]) continue;
            sz[u] += sz[v];
            if (firstSz === -1) firstSz = sz[v];
            else if (sz[v] !== firstSz) ok = false;
        }
        if (ok) good++;
    }
    return good;
};
