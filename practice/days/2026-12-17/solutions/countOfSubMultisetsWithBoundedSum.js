var countSubMultisets = function(nums, l, r) {
    const MOD = 1000000007;
    const freq = new Map();
    let zeros = 0;
    for (const x of nums) {
        if (x === 0) zeros++;
        else freq.set(x, (freq.get(x) || 0) + 1);
    }
    const dp = new Int32Array(r + 1);
    dp[0] = 1;
    for (const [v, c] of freq) {
        if (v > r) continue;
        for (let i = v; i <= r; i++) {
            dp[i] = (dp[i] + dp[i - v]) % MOD;
        }
        const rem = (c + 1) * v;
        for (let i = r; i >= rem; i--) {
            dp[i] = (dp[i] - dp[i - rem] + MOD) % MOD;
        }
    }
    let ans = 0;
    for (let i = l; i <= r; i++) ans = (ans + dp[i]) % MOD;
    return (ans * (zeros + 1)) % MOD;
};
