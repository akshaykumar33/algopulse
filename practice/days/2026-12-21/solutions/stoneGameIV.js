var winnerSquareGame = function(n) {
    const dp = new Uint8Array(n + 1);
    for (let i = 1; i <= n; i++) {
        for (let k = 1; k * k <= i; k++) {
            if (dp[i - k * k] === 0) {
                dp[i] = 1;
                break;
            }
        }
    }
    return dp[n] === 1;
};
