var maxDotProduct = function(nums1, nums2) {
    const m = nums1.length, n = nums2.length;
    const dp = Array.from({ length: m + 1 }, () => new Float64Array(n + 1).fill(-1e18));
    for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {
            const prod = nums1[i - 1] * nums2[j - 1];
            dp[i][j] = Math.max(prod, dp[i - 1][j - 1] + prod, dp[i - 1][j], dp[i][j - 1]);
        }
    }
    return dp[m][n];
};
