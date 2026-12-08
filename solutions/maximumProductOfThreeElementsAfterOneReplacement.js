var maxProduct = function(nums) {
    let m1 = 0, m2 = 0;
    for (let i = 0; i < nums.length; i++) {
        const a = Math.abs(nums[i]);
        if (a >= m1) { m2 = m1; m1 = a; }
        else if (a > m2) m2 = a;
    }
    return m1 * m2 * 100000;
};
