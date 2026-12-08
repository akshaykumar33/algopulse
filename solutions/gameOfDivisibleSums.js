var maxDifference = function(nums) {
    const n = nums.length;
    const dp = new Float64Array(n + 1);
    for (let i = n - 1; i >= 0; i--) {
        const v1 = nums[i];
        let best = (v1 % 3 !== 0) ? (v1 + dp[i + 1]) : (v1 - dp[i + 1]);
        if (i + 1 < n) {
            const v2 = v1 + nums[i + 1];
            const opt2 = (v2 % 3 !== 0) ? (v2 + dp[i + 2]) : (v2 - dp[i + 2]);
            if (opt2 > best) best = opt2;
        }
        dp[i] = best;
    }
    return dp[0];
};
