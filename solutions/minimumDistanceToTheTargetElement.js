var getMinDistance = function(nums, target, start) {
    let ans = nums.length;
    for (let i = 0; i < nums.length; i++) {
        if (nums[i] === target) {
            const d = Math.abs(i - start);
            if (d < ans) ans = d;
        }
    }
    return ans;
};
