var isPrintable = function(targetGrid) {
    const m = targetGrid.length;
    const n = targetGrid[0].length;
    const minR = new Int32Array(61).fill(61);
    const maxR = new Int32Array(61).fill(-1);
    const minC = new Int32Array(61).fill(61);
    const maxC = new Int32Array(61).fill(-1);
    const present = new Uint8Array(61);
    let totalColors = 0;
    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            const col = targetGrid[r][c];
            if (!present[col]) {
                present[col] = 1;
                totalColors++;
            }
            if (r < minR[col]) minR[col] = r;
            if (r > maxR[col]) maxR[col] = r;
            if (c < minC[col]) minC[col] = c;
            if (c > maxC[col]) maxC[col] = c;
        }
    }
    const adj = Array.from({ length: 61 }, () => []);
    const indeg = new Int32Array(61);
    const seenEdge = new Uint8Array(61 * 61);
    for (let c = 1; c <= 60; c++) {
        if (!present[c]) continue;
        for (let r = minR[c]; r <= maxR[c]; r++) {
            for (let col = minC[c]; col <= maxC[c]; col++) {
                const d = targetGrid[r][col];
                if (d !== c && !seenEdge[c * 61 + d]) {
                    seenEdge[c * 61 + d] = 1;
                    adj[c].push(d);
                    indeg[d]++;
                }
            }
        }
    }
    const q = [];
    for (let c = 1; c <= 60; c++) {
        if (present[c] && indeg[c] === 0) q.push(c);
    }
    let head = 0;
    let visited = 0;
    while (head < q.length) {
        const u = q[head++];
        visited++;
        const nbrs = adj[u];
        for (let i = 0; i < nbrs.length; i++) {
            const v = nbrs[i];
            indeg[v]--;
            if (indeg[v] === 0) q.push(v);
        }
    }
    return visited === totalColors;
};
