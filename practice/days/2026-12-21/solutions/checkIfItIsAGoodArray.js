var isGoodArray = function(nums) {
    const gcd = (a, b) => {
        while (b !== 0) {
            const t = a % b;
            a = b;
            b = t;
        }
        return a;
    };
    let g = 0;
    for (let i = 0; i < nums.length; i++) {
        g = gcd(g, nums[i]);
        if (g === 1) return true;
    }
    return g === 1;
};
