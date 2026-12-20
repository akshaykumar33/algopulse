var maxSum = function(nums, k) {
    const MOD = 1000000007n;
    const cnt = new Int32Array(31);
    for (let i = 0; i < nums.length; i++) {
        const x = nums[i];
        for (let b = 0; b < 31; b++) {
            if ((x >>> b) & 1) cnt[b]++;
        }
    }
    let ans = 0n;
    for (let i = 0; i < k; i++) {
        let x = 0n;
        for (let b = 0; b < 31; b++) {
            if (cnt[b] > 0) {
                cnt[b]--;
                x |= 1n << BigInt(b);
            }
        }
        if (x === 0n) break;
        ans = (ans + ((x * x) % MOD)) % MOD;
    }
    return Number(ans);
};
