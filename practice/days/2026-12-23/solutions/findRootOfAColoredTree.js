var findColoredRoot = function(edges, colors) {
    const n = colors.length;
    const col = new Uint8Array(n);
    for (let i = 0; i < n; i++) {
        const ch = colors.charCodeAt(i);
        col[i] = ch === 82 ? 0 : (ch === 66 ? 1 : 2);
    }
    const inDeg = new Uint8Array(n);
    const outDeg = new Uint8Array(n);
    for (let i = 0; i < edges.length; i++) {
        const u = edges[i][0];
        const v = edges[i][1];
        const diff = (col[v] - col[u] + 3) % 3;
        if (diff === 0) return -1;
        if (diff === 1) {
            outDeg[u]++;
            inDeg[v]++;
        } else {
            outDeg[v]++;
            inDeg[u]++;
        }
    }
    let root = -1;
    for (let i = 0; i < n; i++) {
        if (outDeg[i] > 2) return -1;
        if (inDeg[i] === 0) {
            if (root !== -1) return -1;
            root = i;
        } else if (inDeg[i] !== 1) {
            return -1;
        }
    }
    return root;
};
