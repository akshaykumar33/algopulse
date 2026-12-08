var assignEdgeWeights = function(edges) {
    const MOD = 1000000007;
    const n = edges.length + 1;
    const adj = Array.from({ length: n + 1 }, () => []);
    for (let i = 0; i < edges.length; i++) {
        adj[edges[i][0]].push(edges[i][1]);
        adj[edges[i][1]].push(edges[i][0]);
    }
    const dist = new Int32Array(n + 1).fill(-1);
    const q = new Int32Array(n);
    let head = 0, tail = 0;
    q[tail++] = 1;
    dist[1] = 0;
    let maxD = 0;
    while (head < tail) {
        const u = q[head++];
        const d = dist[u];
        if (d > maxD) maxD = d;
        const list = adj[u];
        for (let i = 0; i < list.length; i++) {
            const v = list[i];
            if (dist[v] === -1) {
                dist[v] = d + 1;
                q[tail++] = v;
            }
        }
    }
    let ans = 1;
    for (let i = 0; i < maxD - 1; i++) {
        ans = (ans << 1) % MOD;
    }
    return ans;
};
