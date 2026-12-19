var maxValue = function(events, k) {
    events.sort((a, b) => a[1] - b[1]);
    const n = events.length;
    const prev = new Int32Array(n);
    for (let i = 0; i < n; i++) {
        let l = 0, r = i;
        while (l < r) {
            const m = (l + r) >> 1;
            if (events[m][1] < events[i][0]) l = m + 1;
            else r = m;
        }
        prev[i] = l;
    }
    let dp = new Int32Array(n + 1);
    for (let j = 1; j <= k; j++) {
        const ndp = new Int32Array(n + 1);
        for (let i = 1; i <= n; i++) {
            const take = dp[prev[i - 1]] + events[i - 1][2];
            ndp[i] = Math.max(ndp[i - 1], take);
        }
        dp = ndp;
    }
    return dp[n];
};
