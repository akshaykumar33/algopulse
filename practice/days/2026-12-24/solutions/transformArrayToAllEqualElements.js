var canMakeEqual = function(nums, k) {
    const n = nums.length;
    const check = (target) => {
        let ops = 0;
        let flip = 1;
        for (let i = 0; i < n - 1; i++) {
            if (nums[i] * flip !== target) {
                ops++;
                if (ops > k) return false;
                flip = -1;
            } else {
                flip = 1;
            }
        }
        return nums[n - 1] * flip === target;
    };
    return check(1) || check(-1);
};
