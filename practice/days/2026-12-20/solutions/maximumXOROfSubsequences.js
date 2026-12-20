var maxXorSubsequences = function(nums) {
    const basis = new Int32Array(31);
    for (let i = 0; i < nums.length; i++) {
        let x = nums[i];
        for (let b = 30; b >= 0; b--) {
            if (!((x >> b) & 1)) continue;
            if (!basis[b]) {
                basis[b] = x;
                break;
            }
            x ^= basis[b];
        }
    }
    let ans = 0;
    for (let b = 30; b >= 0; b--) {
        if ((ans ^ basis[b]) > ans) ans ^= basis[b];
    }
    return ans;
};
