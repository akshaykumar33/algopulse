var largestPathValue = function(colors, edges) {
    const n = colors.length;
    const adj = new Array(n);
    for (let i = 0; i < n; i++) adj[i] = [];
    const indeg = new Int32Array(n);
    for (let i = 0; i < edges.length; i++) {
        const u = edges[i][0];
        const v = edges[i][1];
        adj[u].push(v);
        indeg[v]++;
    }

    const queue = new Int32Array(n);
    let head = 0;
    let tail = 0;
    for (let i = 0; i < n; i++) {
        if (indeg[i] === 0) queue[tail++] = i;
    }

    const dp = new Int32Array(n * 26);
    let seen = 0;
    let ans = 0;

    while (head < tail) {
        const u = queue[head++];
        seen++;
        const baseU = u * 26;
        const cu = colors.charCodeAt(u) - 97;
        const val = ++dp[baseU + cu];
        if (val > ans) ans = val;

        const nexts = adj[u];
        for (let i = 0; i < nexts.length; i++) {
            const v = nexts[i];
            const baseV = v * 26;
            for (let c = 0; c < 26; c++) {
                if (dp[baseU + c] > dp[baseV + c]) {
                    dp[baseV + c] = dp[baseU + c];
                }
            }
            if (--indeg[v] === 0) queue[tail++] = v;
        }
    }

    return seen === n ? ans : -1;
};
