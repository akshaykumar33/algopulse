var isPossible = function(n, edges) {
    const deg = new Int32Array(n + 1);
    for (let i = 0; i < edges.length; i++) {
        deg[edges[i][0]]++;
        deg[edges[i][1]]++;
    }
    const odd = [];
    const oddIdx = new Int32Array(n + 1).fill(-1);
    for (let i = 1; i <= n; i++) {
        if ((deg[i] & 1) === 1) {
            oddIdx[i] = odd.length;
            odd.push(i);
            if (odd.length > 4) return false;
        }
    }
    if (odd.length === 0) return true;
    if (odd.length === 1 || odd.length === 3) return false;
    const adjOdd = Array.from({ length: odd.length }, () => new Set());
    for (let i = 0; i < edges.length; i++) {
        const u = edges[i][0];
        const v = edges[i][1];
        if (oddIdx[u] !== -1) adjOdd[oddIdx[u]].add(v);
        if (oddIdx[v] !== -1) adjOdd[oddIdx[v]].add(u);
    }
    if (odd.length === 2) {
        const a = odd[0];
        const b = odd[1];
        if (!adjOdd[0].has(b)) return true;
        for (let c = 1; c <= n; c++) {
            if (c !== a && c !== b && !adjOdd[0].has(c) && !adjOdd[1].has(c)) {
                return true;
            }
        }
        return false;
    }
    const a = odd[0];
    const b = odd[1];
    const c = odd[2];
    const d = odd[3];
    if (!adjOdd[0].has(b) && !adjOdd[2].has(d)) return true;
    if (!adjOdd[0].has(c) && !adjOdd[1].has(d)) return true;
    if (!adjOdd[0].has(d) && !adjOdd[1].has(c)) return true;
    return false;
};
