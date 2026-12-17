var maxFrequencyScore = function(nums, k) {
    nums.sort((a, b) => a - b);
    const n = nums.length;
    const pref = new Float64Array(n + 1);
    for (let i = 0; i < n; i++) pref[i + 1] = pref[i] + nums[i];
    let l = 0, ans = 1;
    for (let r = 0; r < n; r++) {
        while (l <= r) {
            const m = (l + r) >> 1;
            const leftCost = nums[m] * (m - l) - (pref[m] - pref[l]);
            const rightCost = (pref[r + 1] - pref[m + 1]) - nums[m] * (r - m);
            if (leftCost + rightCost <= k) break;
            l++;
        }
        if (r - l + 1 > ans) ans = r - l + 1;
    }
    return ans;
};
