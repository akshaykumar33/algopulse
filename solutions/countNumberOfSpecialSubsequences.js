var countSpecialSubsequences = function(nums) {
    const MOD = 1000000007;
    let d0 = 0, d1 = 0, d2 = 0;
    for (const x of nums) {
        if (x === 0) d0 = (2 * d0 + 1) % MOD;
        else if (x === 1) d1 = (2 * d1 + d0) % MOD;
        else d2 = (2 * d2 + d1) % MOD;
    }
    return d2;
};
