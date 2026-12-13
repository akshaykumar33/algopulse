var maximumScore = function(nums, multipliers) {
    const n = nums.length;
    const m = multipliers.length;
    const dp = new Float64Array(m + 1);
    for (let i = m - 1; i >= 0; i--) {
        const mul = multipliers[i];
        for (let l = 0; l <= i; l++) {
            const r = n - 1 - (i - l);
            const takeLeft = mul * nums[l] + dp[l + 1];
            const takeRight = mul * nums[r] + dp[l];
            dp[l] = takeLeft > takeRight ? takeLeft : takeRight;
        }
    }
    return dp[0];
};
