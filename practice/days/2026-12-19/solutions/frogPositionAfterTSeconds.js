var frogPosition = function(n, edges, t, target) {
    const adj = Array.from({ length: n + 1 }, () => []);
    for (const [u, v] of edges) {
        adj[u].push(v);
        adj[v].push(u);
    }
    const q = [[1, 0, 1, 0]];
    let head = 0;
    while (head < q.length) {
        const [u, p, prob, time] = q[head++];
        let cnt = 0;
        for (const v of adj[u]) if (v !== p) cnt++;
        if (u === target) {
            if (time === t || (time < t && cnt === 0)) return prob;
            return 0;
        }
        if (time === t || cnt === 0) continue;
        const np = prob / cnt;
        for (const v of adj[u]) {
            if (v !== p) q.push([v, u, np, time + 1]);
        }
    }
    return 0;
};
