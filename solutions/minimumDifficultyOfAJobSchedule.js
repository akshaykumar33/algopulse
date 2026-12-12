var minDifficulty = function(jobDifficulty, d) {
    const n = jobDifficulty.length;
    if (n < d) return -1;
    const INF = 1e9;
    let dp = new Int32Array(n + 1).fill(INF);
    let mx = 0;
    for (let i = 1; i <= n; i++) {
        if (jobDifficulty[i - 1] > mx) mx = jobDifficulty[i - 1];
        dp[i] = mx;
    }
    for (let day = 2; day <= d; day++) {
        const ndp = new Int32Array(n + 1).fill(INF);
        for (let i = day; i <= n; i++) {
            let curMax = 0;
            for (let j = i - 1; j >= day - 1; j--) {
                if (jobDifficulty[j] > curMax) curMax = jobDifficulty[j];
                const cand = dp[j] + curMax;
                if (cand < ndp[i]) ndp[i] = cand;
            }
        }
        dp = ndp;
    }
    return dp[n];
};
