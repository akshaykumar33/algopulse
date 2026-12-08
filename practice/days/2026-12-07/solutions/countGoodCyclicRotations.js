var countGoodRotations = function(nums) {
    const n = nums.length;
    const half = n >> 1;
    let tot = 0;
    for (let i = 0; i < n; i++) tot += nums[i];
    let cur = 0;
    for (let i = 0; i < half; i++) cur += nums[i];
    let ans = 0;
    for (let i = 0; i < n; i++) {
        if (cur * 2 > tot) ans++;
        cur += nums[(i + half) % n] - nums[i];
    }
    return ans;
};
