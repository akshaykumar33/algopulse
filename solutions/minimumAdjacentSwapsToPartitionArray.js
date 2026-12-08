var minAdjacentSwaps = function(nums, a, b) {
    const MOD = 1000000007;
    let c1 = 0, c2 = 0;
    let ans = 0;
    for (let i = 0; i < nums.length; i++) {
        const v = nums[i];
        if (v < a) ans += c1 + c2;
        else if (v <= b) { ans += c2; c1++; }
        else c2++;
    }
    return ans % MOD;
};
