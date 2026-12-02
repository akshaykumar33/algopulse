var minimumOperations = function(grid) {
    const m = grid.length;
    const n = grid[0].length;
    let dp = new Int32Array(10);
    let nextDp = new Int32Array(10);
    const freq = new Int32Array(10);

    for (let j = 0; j < n; j++) {
        freq.fill(0);
        for (let i = 0; i < m; i++) {
            freq[grid[i][j]]++;
        }

        let min1Val = 1e9;
        let min1Idx = -1;
        let min2Val = 1e9;
        for (let d = 0; d < 10; d++) {
            if (dp[d] < min1Val) {
                min2Val = min1Val;
                min1Val = dp[d];
                min1Idx = d;
            } else if (dp[d] < min2Val) {
                min2Val = dp[d];
            }
        }

        for (let d = 0; d < 10; d++) {
            const bestPrev = d === min1Idx ? min2Val : min1Val;
            nextDp[d] = bestPrev + (m - freq[d]);
        }

        const tmp = dp;
        dp = nextDp;
        nextDp = tmp;
    }

    let ans = 1e9;
    for (let d = 0; d < 10; d++) {
        if (dp[d] < ans) ans = dp[d];
    }
    return ans;
};
