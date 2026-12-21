var hasValidPath = function(grid) {
    const m = grid.length;
    const n = grid[0].length;
    if (((m + n - 1) & 1) !== 0) return false;
    if (grid[0][0] !== '(' || grid[m - 1][n - 1] !== ')') return false;
    const maxB = (m + n - 1) >> 1;
    const limitMask = (1n << BigInt(maxB + 1)) - 1n;
    const dp = new Array(n).fill(0n);
    dp[0] = 2n;
    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            if (i === 0 && j === 0) continue;
            let mask = i > 0 ? dp[j] : 0n;
            if (j > 0) mask |= dp[j - 1];
            if (mask === 0n) {
                dp[j] = 0n;
            } else if (grid[i][j] === '(') {
                dp[j] = (mask << 1n) & limitMask;
            } else {
                dp[j] = mask >> 1n;
            }
        }
    }
    return (dp[n - 1] & 1n) !== 0n;
};
