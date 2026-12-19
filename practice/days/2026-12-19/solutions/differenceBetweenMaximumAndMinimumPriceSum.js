var maxOutput = function(n, edges, price) {
    if (n === 1) return 0;
    const adj = Array.from({ length: n }, () => []);
    for (const [u, v] of edges) {
        adj[u].push(v);
        adj[v].push(u);
    }
    const parent = new Int32Array(n).fill(-1);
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
    const withLeaf = new Float64Array(n);
    const noLeaf = new Float64Array(n);
    let ans = 0;
    for (let i = n - 1; i >= 0; i--) {
        const u = order[i];
        let maxW = price[u], maxN = 0;
        for (const v of adj[u]) {
            if (v === parent[u]) continue;
            if (maxW + noLeaf[v] > ans) ans = maxW + noLeaf[v];
            if (maxN + withLeaf[v] > ans) ans = maxN + withLeaf[v];
            if (withLeaf[v] + price[u] > maxW) maxW = withLeaf[v] + price[u];
            if (noLeaf[v] + price[u] > maxN) maxN = noLeaf[v] + price[u];
        }
        withLeaf[u] = maxW;
        noLeaf[u] = maxN;
    }
    return ans;
};
