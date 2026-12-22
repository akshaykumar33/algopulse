var minCost = function(grid, k) {
    const m = grid.length;
    const n = grid[0].length;
    const INF = 1e18;
    let maxVal = 0;
    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            if (grid[i][j] > maxVal) maxVal = grid[i][j];
        }
    }

    let dp = new Float64Array(m * n);
    dp.fill(INF);
    dp[0] = 0;

    function relax(arr) {
        for (let i = 0; i < m; i++) {
            const row = i * n;
            const gRow = grid[i];
            for (let j = 0; j < n; j++) {
                const idx = row + j;
                const val = gRow[j];
                if (i > 0) {
                    const c = arr[idx - n] + val;
                    if (c < arr[idx]) arr[idx] = c;
                }
                if (j > 0) {
                    const c = arr[idx - 1] + val;
                    if (c < arr[idx]) arr[idx] = c;
                }
            }
        }
    }

    relax(dp);

    const bestVal = new Float64Array(maxVal + 2);
    for (let t = 0; t < k; t++) {
        bestVal.fill(INF);
        for (let i = 0; i < m; i++) {
            const row = i * n;
            const gRow = grid[i];
            for (let j = 0; j < n; j++) {
                const v = gRow[j];
                const d = dp[row + j];
                if (d < bestVal[v]) bestVal[v] = d;
            }
        }
        for (let v = maxVal - 1; v >= 0; v--) {
            if (bestVal[v + 1] < bestVal[v]) bestVal[v] = bestVal[v + 1];
        }
        const ndp = new Float64Array(m * n);
        for (let i = 0; i < m; i++) {
            const row = i * n;
            const gRow = grid[i];
            for (let j = 0; j < n; j++) {
                const idx = row + j;
                const d = dp[idx];
                const tv = bestVal[gRow[j]];
                ndp[idx] = tv < d ? tv : d;
            }
        }
        relax(ndp);
        dp = ndp;
    }

    return dp[m * n - 1];
};
