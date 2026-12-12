var countTriplets = function(nums) {
    const n = nums.length;
    const LIM = 1 << 16;
    const dp = new Int32Array(LIM);
    for (let i = 0; i < n; i++) {
        const a = nums[i];
        dp[a]++;
        for (let j = i + 1; j < n; j++) {
            dp[a & nums[j]] += 2;
        }
    }
    for (let b = 0; b < 16; b++) {
        const step = 1 << b;
        for (let mask = 0; mask < LIM; mask += step << 1) {
            for (let m = mask; m < mask + step; m++) {
                dp[m | step] += dp[m];
            }
        }
    }
    let ans = 0;
    const ALL = LIM - 1;
    for (let i = 0; i < n; i++) {
        ans += dp[ALL ^ nums[i]];
    }
    return ans;
};
