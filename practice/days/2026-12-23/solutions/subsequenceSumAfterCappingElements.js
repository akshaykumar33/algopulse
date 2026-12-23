var subsequenceSumAfterCapping = function(nums, k) {
    const n = nums.length;
    nums.sort((a, b) => a - b);
    const dp = new Uint8Array(k + 1);
    dp[0] = 1;
    const ans = new Array(n);
    let idx = 0;
    for (let x = 1; x <= n; x++) {
        while (idx < n && nums[idx] < x) {
            const v = nums[idx++];
            for (let s = k; s >= v; s--) {
                if (dp[s - v]) dp[s] = 1;
            }
        }
        const cnt = n - idx;
        let ok = false;
        const lim = Math.min(cnt, Math.floor(k / x));
        for (let c = 0; c <= lim; c++) {
            if (dp[k - c * x]) {
                ok = true;
                break;
            }
        }
        ans[x - 1] = ok;
    }
    return ans;
};
