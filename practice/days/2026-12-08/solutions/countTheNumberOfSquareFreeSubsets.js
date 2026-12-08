var squareFreeSubsets = function(nums) {
    const MOD = 1000000007;
    const primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29];
    const freq = new Int32Array(31);
    for (let i = 0; i < nums.length; i++) freq[nums[i]]++;
    const dp = new Float64Array(1024);
    dp[0] = 1;
    for (let v = 2; v <= 30; v++) {
        const f = freq[v];
        if (f === 0) continue;
        let x = v, mask = 0, sq = false;
        for (let j = 0; j < 10; j++) {
            const p = primes[j];
            if (x % (p * p) === 0) { sq = true; break; }
            if (x % p === 0) mask |= 1 << j;
        }
        if (sq) continue;
        for (let m = 1023; m >= 0; m--) {
            if ((m & mask) === 0 && dp[m] > 0) {
                dp[m | mask] = (dp[m | mask] + dp[m] * f) % MOD;
            }
        }
    }
    let sum = 0;
    for (let m = 0; m < 1024; m++) sum = (sum + dp[m]) % MOD;
    let p1 = 1;
    for (let i = 0; i < freq[1]; i++) p1 = (p1 * 2) % MOD;
    return Number((BigInt(sum) * BigInt(p1) - 1n + BigInt(MOD)) % BigInt(MOD));
};
