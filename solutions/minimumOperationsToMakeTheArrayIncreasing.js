var minOperations = function(nums) {
    let ops = 0;
    let prev = nums[0];
    for (let i = 1; i < nums.length; i++) {
        if (nums[i] <= prev) {
            prev++;
            ops += prev - nums[i];
        } else {
            prev = nums[i];
        }
    }
    return ops;
};
