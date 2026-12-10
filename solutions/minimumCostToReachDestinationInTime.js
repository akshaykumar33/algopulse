var minCost = function(maxTime, edges, passingFees) {
    const n = passingFees.length;
    const m = edges.length;
    const INF = 1000000000;
    const dp = new Int32Array((maxTime + 1) * n);
    dp.fill(INF);
    dp[0] = passingFees[0];
    const eu = new Int32Array(m);
    const ev = new Int32Array(m);
    const ew = new Int32Array(m);
    for (let i = 0; i < m; i++) {
        eu[i] = edges[i][0];
        ev[i] = edges[i][1];
        ew[i] = edges[i][2];
    }
    for (let t = 1; t <= maxTime; t++) {
        const curOff = t * n;
        for (let i = 0; i < m; i++) {
            const w = ew[i];
            if (w > t) continue;
            const u = eu[i];
            const v = ev[i];
            const prevOff = (t - w) * n;
            const cu = dp[prevOff + u];
            if (cu < INF) {
                const nv = cu + passingFees[v];
                if (nv < dp[curOff + v]) dp[curOff + v] = nv;
            }
            const cv = dp[prevOff + v];
            if (cv < INF) {
                const nu = cv + passingFees[u];
                if (nu < dp[curOff + u]) dp[curOff + u] = nu;
            }
        }
    }
    let ans = INF;
    for (let t = 0; t <= maxTime; t++) {
        const val = dp[t * n + n - 1];
        if (val < ans) ans = val;
    }
    return ans >= INF ? -1 : ans;
};
