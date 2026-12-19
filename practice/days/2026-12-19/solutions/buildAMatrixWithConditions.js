var buildMatrix = function(k, rowConditions, colConditions) {
    function topo(conds) {
        const adj = Array.from({ length: k + 1 }, () => []);
        const deg = new Int32Array(k + 1);
        for (const [u, v] of conds) {
            adj[u].push(v);
            deg[v]++;
        }
        const q = [];
        for (let i = 1; i <= k; i++) if (deg[i] === 0) q.push(i);
        let head = 0;
        while (head < q.length) {
            const u = q[head++];
            for (const v of adj[u]) {
                if (--deg[v] === 0) q.push(v);
            }
        }
        return q.length === k ? q : null;
    }
    const rOrder = topo(rowConditions);
    const cOrder = topo(colConditions);
    if (!rOrder || !cOrder) return [];
    const rPos = new Int32Array(k + 1);
    const cPos = new Int32Array(k + 1);
    for (let i = 0; i < k; i++) {
        rPos[rOrder[i]] = i;
        cPos[cOrder[i]] = i;
    }
    const mat = Array.from({ length: k }, () => new Array(k).fill(0));
    for (let i = 1; i <= k; i++) mat[rPos[i]][cPos[i]] = i;
    return mat;
};
