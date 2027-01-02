var canBeIncreasing = function(nums) {
    let prev = nums[0];
    let prev2 = -Infinity;
    let removed = 0;
    for (let i = 1; i < nums.length; i++) {
        if (nums[i] <= prev) {
            if (removed === 1) return false;
            removed = 1;
            if (nums[i] > prev2) {
                prev = nums[i];
            }
        } else {
            prev2 = prev;
            prev = nums[i];
        }
    }
    return true;
};
