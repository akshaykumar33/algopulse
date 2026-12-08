var minCost = function(n, cost) {
    const pairs = [[0, 1], [0, 2], [1, 0], [1, 2], [2, 0], [2, 1]];
    let dp = new Float64Array(6);
    for (let s = 0; s < 6; s++) {
        dp[s] = cost[0][pairs[s][0]] + cost[n - 1][pairs[s][1]];
    }
    const half = n >> 1;
    for (let i = 1; i < half; i++) {
        const ndp = new Float64Array(6).fill(Infinity);
        const r = n - 1 - i;
        for (let s = 0; s < 6; s++) {
            const a = pairs[s][0], b = pairs[s][1];
            const add = cost[i][a] + cost[r][b];
            for (let p = 0; p < 6; p++) {
                if (pairs[p][0] !== a && pairs[p][1] !== b) {
                    const v = dp[p] + add;
                    if (v < ndp[s]) ndp[s] = v;
                }
            }
        }
        dp = ndp;
    }
    let ans = Infinity;
    for (let s = 0; s < 6; s++) {
        if (dp[s] < ans) ans = dp[s];
    }
    return ans;
};
