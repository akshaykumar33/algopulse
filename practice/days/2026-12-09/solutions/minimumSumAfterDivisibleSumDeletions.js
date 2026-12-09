var minArraySum = function(nums, k) {
    const best = new Float64Array(k);
    best.fill(Infinity);
    best[0] = 0;
    let dp = 0;
    let pref = 0;
    for (let i = 0; i < nums.length; i++) {
        const x = nums[i];
        pref = (pref + x) % k;
        let cur = dp + x;
        if (best[pref] < cur) cur = best[pref];
        dp = cur;
        if (dp < best[pref]) best[pref] = dp;
    }
    return dp;
};
