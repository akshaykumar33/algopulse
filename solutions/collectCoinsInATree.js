var collectTheCoins = function(coins, edges) {
    const n = coins.length;
    if (n <= 1) return 0;
    const adj = Array.from({ length: n }, () => []);
    const deg = new Int32Array(n);
    for (let i = 0; i < edges.length; i++) {
        const u = edges[i][0];
        const v = edges[i][1];
        adj[u].push(v);
        adj[v].push(u);
        deg[u]++;
        deg[v]++;
    }
    const removed = new Uint8Array(n);
    const q = new Int32Array(n);
    let head = 0;
    let tail = 0;
    for (let i = 0; i < n; i++) {
        if (deg[i] === 1 && coins[i] === 0) {
            q[tail++] = i;
        }
    }
    while (head < tail) {
        const u = q[head++];
        if (removed[u]) continue;
        removed[u] = 1;
        deg[u] = 0;
        const nbrs = adj[u];
        for (let i = 0; i < nbrs.length; i++) {
            const v = nbrs[i];
            if (!removed[v]) {
                deg[v]--;
                if (deg[v] === 1 && coins[v] === 0) {
                    q[tail++] = v;
                }
            }
        }
    }
    for (let round = 0; round < 2; round++) {
        const layer = [];
        for (let i = 0; i < n; i++) {
            if (!removed[i] && deg[i] === 1) {
                layer.push(i);
            }
        }
        for (let k = 0; k < layer.length; k++) {
            const u = layer[k];
            removed[u] = 1;
            deg[u] = 0;
            const nbrs = adj[u];
            for (let i = 0; i < nbrs.length; i++) {
                const v = nbrs[i];
                if (!removed[v]) deg[v]--;
            }
        }
    }
    let rem = 0;
    for (let i = 0; i < n; i++) {
        if (!removed[i]) rem++;
    }
    return rem <= 1 ? 0 : 2 * (rem - 1);
};
