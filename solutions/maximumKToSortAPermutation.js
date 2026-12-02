var sortPermutation = function(nums) {
    let ans = -1;
    for (let i = 0; i < nums.length; i++) {
        if (nums[i] !== i) {
            ans = ans === -1 ? nums[i] : (ans & nums[i]);
        }
    }
    return ans === -1 ? 0 : ans;
};
