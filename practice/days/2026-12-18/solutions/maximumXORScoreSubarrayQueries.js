var maximumSubarrayXor = function(nums, queries) {
    const n = nums.length;
    const dp = Array.from({ length: n }, () => new Int32Array(n));
    const mx = Array.from({ length: n }, () => new Int32Array(n));
    for (let i = 0; i < n; i++) {
        dp[i][i] = nums[i];
        mx[i][i] = nums[i];
    }
    for (let len = 2; len <= n; len++) {
        for (let l = 0; l + len - 1 < n; l++) {
            const r = l + len - 1;
            dp[l][r] = dp[l][r - 1] ^ dp[l + 1][r];
            mx[l][r] = Math.max(dp[l][r], mx[l + 1][r], mx[l][r - 1]);
        }
    }
    return queries.map(([l, r]) => mx[l][r]);
};
