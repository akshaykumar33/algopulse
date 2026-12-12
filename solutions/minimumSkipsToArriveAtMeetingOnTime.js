var minSkips = function(dist, speed, hoursBefore) {
    const n = dist.length;
    const S = speed;
    const limit = hoursBefore * S;
    const INF = 1e18;
    let dp = new Array(n).fill(INF);
    dp[0] = 0;
    for (let i = 0; i < n - 1; i++) {
        const d = dist[i];
        const ndp = new Array(n).fill(INF);
        for (let j = 0; j <= i + 1; j++) {
            if (dp[j] < INF) {
                const t = dp[j] + d;
                const rem = t % S;
                ndp[j] = rem === 0 ? t : t + S - rem;
            }
            if (j > 0 && dp[j - 1] < INF) {
                const skipT = dp[j - 1] + d;
                if (skipT < ndp[j]) ndp[j] = skipT;
            }
        }
        dp = ndp;
    }
    const last = dist[n - 1];
    for (let j = 0; j < n; j++) {
        if (dp[j] + last <= limit) return j;
    }
    return -1;
};
