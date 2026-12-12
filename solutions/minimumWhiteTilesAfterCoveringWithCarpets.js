var minimumWhiteTiles = function(floor, numCarpets, carpetLen) {
    const n = floor.length;
    if (numCarpets * carpetLen >= n) return 0;

    let dp = new Int32Array(n + 1);
    let ndp = new Int32Array(n + 1);
    for (let i = 1; i <= n; i++) {
        dp[i] = dp[i - 1] + (floor.charCodeAt(i - 1) - 48);
    }

    for (let c = 1; c <= numCarpets; c++) {
        ndp[0] = 0;
        for (let i = 1; i <= n; i++) {
            const skip = ndp[i - 1] + (floor.charCodeAt(i - 1) - 48);
            const cover = i >= carpetLen ? dp[i - carpetLen] : 0;
            ndp[i] = skip < cover ? skip : cover;
        }
        const tmp = dp;
        dp = ndp;
        ndp = tmp;
    }

    return dp[n];
};
