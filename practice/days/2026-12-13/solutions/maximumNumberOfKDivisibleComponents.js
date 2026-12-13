var maxKDivisibleComponents = function(n, edges, values, k) {
    const adj = Array.from({ length: n }, () => []);
    for (let i = 0; i < edges.length; i++) {
        const u = edges[i][0];
        const v = edges[i][1];
        adj[u].push(v);
        adj[v].push(u);
    }
    const parent = new Int32Array(n).fill(-1);
    const order = new Int32Array(n);
    let head = 0;
    let tail = 0;
    order[tail++] = 0;
    while (head < tail) {
        const u = order[head++];
        const neighbors = adj[u];
        for (let i = 0; i < neighbors.length; i++) {
            const v = neighbors[i];
            if (v !== parent[u] && v !== 0) {
                parent[v] = u;
                order[tail++] = v;
            }
        }
    }
    const rem = new Float64Array(n);
    for (let i = 0; i < n; i++) {
        rem[i] = values[i] % k;
    }
    let ans = 0;
    for (let i = n - 1; i >= 0; i--) {
        const u = order[i];
        if (rem[u] === 0) {
            ans++;
        } else {
            const p = parent[u];
            if (p !== -1) {
                rem[p] = (rem[p] + rem[u]) % k;
            }
        }
    }
    return ans;
};
