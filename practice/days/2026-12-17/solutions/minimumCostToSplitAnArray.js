var minCost = function(nums, k) {
    const n = nums.length;
    const dp = new Float64Array(n + 1).fill(1e18);
    dp[0] = 0;
    const freq = new Int32Array(n);
    for (let i = 1; i <= n; i++) {
        freq.fill(0);
        let trimmed = 0;
        for (let j = i - 1; j >= 0; j--) {
            const v = nums[j];
            const c = ++freq[v];
            if (c === 2) trimmed += 2;
            else if (c > 2) trimmed += 1;
            const cand = dp[j] + k + trimmed;
            if (cand < dp[i]) dp[i] = cand;
        }
    }
    return dp[n];
};
