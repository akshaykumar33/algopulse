var connectTwoGroups = function(cost) {
    const n = cost.length;
    const m = cost[0].length;
    const full = 1 << m;
    const INF = 1e9;
    const minCol = new Int32Array(m).fill(INF);
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < m; j++) {
            if (cost[i][j] < minCol[j]) minCol[j] = cost[i][j];
        }
    }
    let dp = new Int32Array(full).fill(INF);
    dp[0] = 0;
    for (let i = 0; i < n; i++) {
        const ndp = new Int32Array(full).fill(INF);
        const row = cost[i];
        for (let mask = 0; mask < full; mask++) {
            const cur = dp[mask];
            if (cur === INF) continue;
            for (let j = 0; j < m; j++) {
                const nm = mask | (1 << j);
                const val = cur + row[j];
                if (val < ndp[nm]) ndp[nm] = val;
            }
        }
        dp = ndp;
    }
    let ans = INF;
    for (let mask = 0; mask < full; mask++) {
        let total = dp[mask];
        if (total >= ans) continue;
        for (let j = 0; j < m; j++) {
            if (!((mask >> j) & 1)) total += minCol[j];
        }
        if (total < ans) ans = total;
    }
    return ans;
};
