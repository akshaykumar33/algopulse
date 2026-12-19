var sumOfPower = function(nums) {
    const MOD = 1000000007n;
    nums.sort((a, b) => a - b);
    let ans = 0n;
    let pref = 0n;
    for (let i = 0; i < nums.length; i++) {
        const x = BigInt(nums[i]);
        const sq = (x * x) % MOD;
        const mult = (pref + x) % MOD;
        ans = (ans + sq * mult) % MOD;
        pref = (pref * 2n + x) % MOD;
    }
    return Number(ans);
};
