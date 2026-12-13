var findRedundantDirectedConnection = function(edges) {
    const n = edges.length;
    const inParent = new Int32Array(n + 1);
    let cand1 = null;
    let cand2 = null;
    for (let i = 0; i < n; i++) {
        const u = edges[i][0];
        const v = edges[i][1];
        if (inParent[v] === 0) {
            inParent[v] = u;
        } else {
            cand1 = [inParent[v], v];
            cand2 = [u, v];
            break;
        }
    }
    const parent = new Int32Array(n + 1);
    for (let i = 1; i <= n; i++) parent[i] = i;
    function find(x) {
        while (parent[x] !== x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }
    for (let i = 0; i < n; i++) {
        const e = edges[i];
        if (cand2 !== null && e[0] === cand2[0] && e[1] === cand2[1]) continue;
        const ru = find(e[0]);
        const rv = find(e[1]);
        if (ru === rv) {
            return cand1 !== null ? cand1 : e;
        }
        parent[rv] = ru;
    }
    return cand2;
};
