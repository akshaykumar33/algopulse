var minCost = function(n, colors, edges) {
    const adj = Array.from({ length: n }, () => []);
    for (let i = 0; i < edges.length; i++) {
        const u = edges[i][0];
        const v = edges[i][1];
        adj[u].push(v);
        adj[v].push(u);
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
    const subSz = new Int32Array(n).fill(1);
    for (let i = n - 1; i >= 1; i--) {
        const u = order[i];
        subSz[parent[u]] += subSz[u];
    }
    const rCost = new Float64Array(n);
    const dpIn = new Float64Array(n);
    for (let i = n - 1; i >= 0; i--) {
        const u = order[i];
        let rc = colors[u] === 'R' ? subSz[u] : 0;
        let di = colors[u] === 'B' ? subSz[u] : 0;
        const list = adj[u];
        for (let j = 0; j < list.length; j++) {
            const v = list[j];
            if (v === parent[u]) continue;
            rc += rCost[v];
            di += rCost[v] < dpIn[v] ? rCost[v] : dpIn[v];
        }
        rCost[u] = rc;
        dpIn[u] = di;
    }
    const totalR = rCost[0];
    let ans = totalR;
    for (let u = 0; u < n; u++) {
        const cand = totalR - rCost[u] + dpIn[u];
        if (cand < ans) ans = cand;
    }
    return ans;
};
