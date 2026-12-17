var sortItems = function(n, m, group, beforeItems) {
    let gId = m;
    for (let i = 0; i < n; i++) {
        if (group[i] === -1) group[i] = gId++;
    }
    const itemAdj = Array.from({ length: n }, () => []);
    const itemDeg = new Int32Array(n);
    const grpAdj = Array.from({ length: gId }, () => []);
    const grpDeg = new Int32Array(gId);
    for (let i = 0; i < n; i++) {
        for (const prev of beforeItems[i]) {
            itemAdj[prev].push(i);
            itemDeg[i]++;
            if (group[prev] !== group[i]) {
                grpAdj[group[prev]].push(group[i]);
                grpDeg[group[i]]++;
            }
        }
    }
    function topo(nodes, adj, deg) {
        const q = [];
        for (let i = 0; i < nodes; i++) if (deg[i] === 0) q.push(i);
        let head = 0;
        while (head < q.length) {
            const u = q[head++];
            for (const v of adj[u]) {
                if (--deg[v] === 0) q.push(v);
            }
        }
        return q.length === nodes ? q : [];
    }
    const grpOrder = topo(gId, grpAdj, grpDeg);
    if (grpOrder.length === 0) return [];
    const itemOrder = topo(n, itemAdj, itemDeg);
    if (itemOrder.length === 0) return [];
    const grouped = Array.from({ length: gId }, () => []);
    for (const u of itemOrder) grouped[group[u]].push(u);
    const ans = [];
    for (const g of grpOrder) {
        for (const u of grouped[g]) ans.push(u);
    }
    return ans;
};
