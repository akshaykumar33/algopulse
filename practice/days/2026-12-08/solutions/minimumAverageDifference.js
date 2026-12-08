var minimumAverageDifference = function(nums) {
    const n = nums.length;
    let tot = 0;
    for (let i = 0; i < n; i++) tot += nums[i];
    let pref = 0;
    let best = Infinity;
    let idx = 0;
    for (let i = 0; i < n; i++) {
        pref += nums[i];
        const a1 = Math.floor(pref / (i + 1));
        const rem = n - 1 - i;
        const a2 = rem === 0 ? 0 : Math.floor((tot - pref) / rem);
        const d = Math.abs(a1 - a2);
        if (d < best) { best = d; idx = i; }
    }
    return idx;
};
