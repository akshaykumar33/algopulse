var maximumMedianSum = function(nums) {
    nums.sort((a, b) => a - b);
    const n = nums.length;
    const k = n / 3;
    let ans = 0;
    for (let i = 0; i < k; i++) {
        ans += nums[n - 2 - 2 * i];
    }
    return ans;
};
