var getMaximumGenerated = function(n) {
    if (n === 0) return 0;
    if (n === 1) return 1;
    const nums = new Int32Array(n + 1);
    nums[1] = 1;
    let ans = 1;
    for (let i = 2; i <= n; i++) {
        if ((i & 1) === 0) {
            nums[i] = nums[i >> 1];
        } else {
            const half = i >> 1;
            nums[i] = nums[half] + nums[half + 1];
        }
        if (nums[i] > ans) ans = nums[i];
    }
    return ans;
};
