var maxProduct = function(nums) {
    let a = 0;
    let b = 0;
    for (let i = 0; i < nums.length; i++) {
        const v = nums[i];
        if (v >= a) {
            b = a;
            a = v;
        } else if (v > b) {
            b = v;
        }
    }
    return (a - 1) * (b - 1);
};
