var minRemovals = function(nums, target) {
    const LIM = 16384;
    let dp = new Int32Array(LIM).fill(-1);
    dp[0] = 0;
    for (let i = 0; i < nums.length; i++) {
        const v = nums[i];
        const ndp = new Int32Array(dp);
        for (let x = 0; x < LIM; x++) {
            if (dp[x] !== -1) {
                const c = dp[x] + 1;
                if (c > ndp[x ^ v]) ndp[x ^ v] = c;
            }
        }
        dp = ndp;
    }
    return dp[target] === -1 ? -1 : nums.length - dp[target];
};
