var findMaximumScore = function(nums) {
    let ans = 0;
    let mx = nums[0];
    for (let i = 1; i < nums.length; i++) {
        ans += mx;
        if (nums[i] > mx) mx = nums[i];
    }
    return ans;
};
