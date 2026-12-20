var interactionCosts = function(n, edges, group) {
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
    parent[0] = -2;
    while (head < tail) {
        const u = order[head++];
        const nbrs = adj[u];
        for (let i = 0; i < nbrs.length; i++) {
            const v = nbrs[i];
            if (parent[v] === -1) {
                parent[v] = u;
                order[tail++] = v;
            }
        }
    }
    const tot = new Int32Array(21);
    for (let i = 0; i < n; i++) tot[group[i]]++;
    const cnt = new Int32Array(n);
    let ans = 0;
    for (let g = 1; g <= 20; g++) {
        const tg = tot[g];
        if (tg < 2) continue;
        for (let i = 0; i < n; i++) cnt[i] = group[i] === g ? 1 : 0;
        for (let i = n - 1; i >= 1; i--) {
            const u = order[i];
            const c = cnt[u];
            ans += c * (tg - c);
            cnt[parent[u]] += c;
        }
    }
    return ans;
};
