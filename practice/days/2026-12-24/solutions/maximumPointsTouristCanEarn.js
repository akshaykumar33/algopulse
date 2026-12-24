var maxScore = function(n, k, stayScore, travelScore) {
    let dp = new Int32Array(n);
    let ndp = new Int32Array(n);
    for (let d = 0; d < k; d++) {
        const stay = stayScore[d];
        for (let j = 0; j < n; j++) {
            ndp[j] = dp[j] + stay[j];
        }
        for (let c = 0; c < n; c++) {
            const base = dp[c];
            const tr = travelScore[c];
            for (let j = 0; j < n; j++) {
                const val = base + tr[j];
                if (val > ndp[j]) ndp[j] = val;
            }
        }
        const tmp = dp;
        dp = ndp;
        ndp = tmp;
    }
    let ans = 0;
    for (let j = 0; j < n; j++) {
        if (dp[j] > ans) ans = dp[j];
    }
    return ans;
};
