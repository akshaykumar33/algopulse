var maxCoins = function(nums) {
    const n = nums.length;
    const m = n + 2;
    const a = new Int32Array(m);
    a[0] = 1;
    a[m - 1] = 1;
    for (let i = 0; i < n; i++) a[i + 1] = nums[i];
    const dp = new Int32Array(m * m);
    for (let len = 2; len < m; len++) {
        for (let l = 0; l + len < m; l++) {
            const r = l + len;
            const lr = a[l] * a[r];
            let best = 0;
            for (let k = l + 1; k < r; k++) {
                const val = dp[l * m + k] + dp[k * m + r] + lr * a[k];
                if (val > best) best = val;
            }
            dp[l * m + r] = best;
        }
    }
    return dp[m - 1];
};
