var minCost = function(houses, cost, m, n, target) {
    const INF = 1000000000;
    const stride = target + 1;
    let dp = new Int32Array((n + 1) * stride);
    let ndp = new Int32Array((n + 1) * stride);
    dp.fill(INF);
    if (houses[0] !== 0) {
        dp[houses[0] * stride + 1] = 0;
    } else {
        for (let c = 1; c <= n; c++) dp[c * stride + 1] = cost[0][c - 1];
    }
    const m1 = new Int32Array(stride);
    const c1 = new Int32Array(stride);
    const m2 = new Int32Array(stride);
    for (let i = 1; i < m; i++) {
        ndp.fill(INF);
        const prevMaxT = i < target ? i : target;
        for (let t = 1; t <= prevMaxT; t++) {
            let f1 = INF;
            let fc = 0;
            let f2 = INF;
            for (let c = 1; c <= n; c++) {
                const v = dp[c * stride + t];
                if (v < f1) {
                    f2 = f1;
                    f1 = v;
                    fc = c;
                } else if (v < f2) {
                    f2 = v;
                }
            }
            m1[t] = f1;
            c1[t] = fc;
            m2[t] = f2;
        }
        const fixed = houses[i] !== 0;
        const cs = fixed ? houses[i] : 1;
        const ce = fixed ? houses[i] : n;
        const maxT = i + 1 < target ? i + 1 : target;
        for (let c = cs; c <= ce; c++) {
            const add = fixed ? 0 : cost[i][c - 1];
            for (let t = 1; t <= maxT; t++) {
                let best = dp[c * stride + t];
                if (t > 1) {
                    const diff = c === c1[t - 1] ? m2[t - 1] : m1[t - 1];
                    if (diff < best) best = diff;
                }
                if (best < INF) ndp[c * stride + t] = best + add;
            }
        }
        const tmp = dp;
        dp = ndp;
        ndp = tmp;
    }
    let ans = INF;
    for (let c = 1; c <= n; c++) {
        const v = dp[c * stride + target];
        if (v < ans) ans = v;
    }
    return ans >= INF ? -1 : ans;
};
