var shortestPathLength = function(graph) {
    const n = graph.length;
    if (n === 1) return 0;
    const fullMask = (1 << n) - 1;
    const vis = new Uint8Array(1 << (n + 4));
    const q = [];
    for (let i = 0; i < n; i++) {
        const state = ((1 << i) << 4) | i;
        vis[state] = 1;
        q.push(state);
    }
    let head = 0;
    let steps = 0;
    while (head < q.length) {
        const levelEnd = q.length;
        while (head < levelEnd) {
            const state = q[head++];
            const u = state & 15;
            const mask = state >> 4;
            const neighbors = graph[u];
            for (let i = 0; i < neighbors.length; i++) {
                const v = neighbors[i];
                const nmask = mask | (1 << v);
                if (nmask === fullMask) return steps + 1;
                const nstate = (nmask << 4) | v;
                if (!vis[nstate]) {
                    vis[nstate] = 1;
                    q.push(nstate);
                }
            }
        }
        steps++;
    }
    return 0;
};
