var maxSelectedElements = function(nums) {
    const sorted = nums.slice().sort((a, b) => a - b);
    const maxVal = sorted[sorted.length - 1];
    const dp = new Int32Array(maxVal + 3);
    let ans = 0;
    for (let i = 0; i < sorted.length; i++) {
        const x = sorted[i];
        const a = dp[x] + 1;
        if (a > dp[x + 1]) dp[x + 1] = a;
        const b = dp[x - 1] + 1;
        if (b > dp[x]) dp[x] = b;
        if (dp[x + 1] > ans) ans = dp[x + 1];
        if (dp[x] > ans) ans = dp[x];
    }
    return ans;
};
