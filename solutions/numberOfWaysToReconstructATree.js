var checkWays = function(pairs) {
    const MAXV = 501;
    const present = new Uint8Array(MAXV);
    const deg = new Int32Array(MAXV);
    const adj = Array.from({ length: MAXV }, () => new Uint8Array(MAXV));
    const nbrs = Array.from({ length: MAXV }, () => []);
    for (let i = 0; i < pairs.length; i++) {
        const u = pairs[i][0];
        const v = pairs[i][1];
        present[u] = 1;
        present[v] = 1;
        adj[u][v] = 1;
        adj[v][u] = 1;
        deg[u]++;
        deg[v]++;
        nbrs[u].push(v);
        nbrs[v].push(u);
    }
    const nodes = [];
    for (let u = 1; u < MAXV; u++) {
        if (present[u]) nodes.push(u);
    }
    const m = nodes.length;
    nodes.sort((a, b) => deg[b] - deg[a] || a - b);
    if (deg[nodes[0]] !== m - 1) return 0;
    let ways = 1;
    for (let i = 1; i < m; i++) {
        const u = nodes[i];
        const uDeg = deg[u];
        let p = -1;
        let pDeg = MAXV;
        const nu = nbrs[u];
        for (let j = 0; j < nu.length; j++) {
            const v = nu[j];
            if (deg[v] >= uDeg && deg[v] < pDeg) {
                pDeg = deg[v];
                p = v;
            }
        }
        if (p === -1) return 0;
        const ap = adj[p];
        for (let j = 0; j < nu.length; j++) {
            const w = nu[j];
            if (w !== p && ap[w] === 0) return 0;
        }
        if (pDeg === uDeg) ways = 2;
    }
    return ways;
};
