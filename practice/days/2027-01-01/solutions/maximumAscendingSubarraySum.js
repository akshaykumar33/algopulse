var maxAscendingSum = function(nums) {
    let cur = nums[0];
    let ans = nums[0];
    for (let i = 1; i < nums.length; i++) {
        if (nums[i] > nums[i - 1]) {
            cur += nums[i];
        } else {
            cur = nums[i];
        }
        if (cur > ans) ans = cur;
    }
    return ans;
};
