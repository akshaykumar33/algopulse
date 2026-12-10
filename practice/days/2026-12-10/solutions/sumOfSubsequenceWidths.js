var sumSubseqWidths = function(nums) {
    const MOD = 1000000007;
    const sorted = nums.slice().sort((a, b) => a - b);
    const n = sorted.length;
    let ans = 0;
    let p = 1;
    for (let i = 0; i < n; i++) {
        ans = (ans + (sorted[i] - sorted[n - 1 - i]) * p) % MOD;
        p = (p * 2) % MOD;
    }
    return (ans + MOD) % MOD;
};
