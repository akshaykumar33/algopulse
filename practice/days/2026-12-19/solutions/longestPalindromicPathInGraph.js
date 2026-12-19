var maxLen = function(n, edges, label) {
    const adj = Array.from({ length: n }, () => []);
    for (const [u, v] of edges) {
        adj[u].push(v);
        adj[v].push(u);
    }
    const memo = new Map();
    let ans = 1;
    function dfs(u, v, mask) {
        if (u > v) { const t = u; u = v; v = t; }
        const key = (mask << 8) | (u << 4) | v;
        if (memo.has(key)) return memo.get(key);
        let best = 0;
        for (const nu of adj[u]) {
            if ((mask >> nu) & 1) continue;
            for (const nv of adj[v]) {
                if (nu === nv || ((mask >> nv) & 1)) continue;
                if (label[nu] === label[nv]) {
                    const cand = 2 + dfs(nu, nv, mask | (1 << nu) | (1 << nv));
                    if (cand > best) best = cand;
                }
            }
        }
        memo.set(key, best);
        return best;
    }
    for (let i = 0; i < n; i++) {
        const c = 1 + dfs(i, i, 1 << i);
        if (c > ans) ans = c;
    }
    for (const [u, v] of edges) {
        if (label[u] === label[v]) {
            const c = 2 + dfs(u, v, (1 << u) | (1 << v));
            if (c > ans) ans = c;
        }
    }
    return ans;
};
