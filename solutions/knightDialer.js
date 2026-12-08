var knightDialer = function(n) {
    const MOD = 1000000007;
    const moves = [[4,6],[6,8],[7,9],[4,8],[0,3,9],[],[0,1,7],[2,6],[1,3],[2,4]];
    let dp = new Int32Array(10).fill(1);
    let ndp = new Int32Array(10);
    for (let step = 1; step < n; step++) {
        ndp.fill(0);
        for (let d = 0; d < 10; d++) {
            const v = dp[d];
            if (v === 0) continue;
            const nxt = moves[d];
            for (let j = 0; j < nxt.length; j++) {
                const k = nxt[j];
                ndp[k] += v;
                if (ndp[k] >= MOD) ndp[k] -= MOD;
            }
        }
        const tmp = dp; dp = ndp; ndp = tmp;
    }
    let ans = 0;
    for (let d = 0; d < 10; d++) ans = (ans + dp[d]) % MOD;
    return ans;
};
