var minimumTime = function(n, relations, time) {
    const adj = Array.from({ length: n }, () => []);
    const indeg = new Int32Array(n);
    for (let i = 0; i < relations.length; i++) {
        const u = relations[i][0] - 1;
        const v = relations[i][1] - 1;
        adj[u].push(v);
        indeg[v]++;
    }
    const dp = new Float64Array(n);
    const q = new Int32Array(n);
    let head = 0;
    let tail = 0;
    for (let i = 0; i < n; i++) {
        dp[i] = time[i];
        if (indeg[i] === 0) {
            q[tail++] = i;
        }
    }
    let ans = 0;
    while (head < tail) {
        const u = q[head++];
        if (dp[u] > ans) ans = dp[u];
        const nexts = adj[u];
        for (let i = 0; i < nexts.length; i++) {
            const v = nexts[i];
            const cand = dp[u] + time[v];
            if (cand > dp[v]) dp[v] = cand;
            indeg[v]--;
            if (indeg[v] === 0) {
                q[tail++] = v;
            }
        }
    }
    return ans;
};
