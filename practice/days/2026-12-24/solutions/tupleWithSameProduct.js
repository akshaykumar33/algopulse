var tupleSameProduct = function(nums) {
    const n = nums.length;
    const freq = new Map();
    let ans = 0;
    for (let i = 0; i < n; i++) {
        const a = nums[i];
        for (let j = i + 1; j < n; j++) {
            const p = a * nums[j];
            const c = freq.get(p) || 0;
            ans += c * 8;
            freq.set(p, c + 1);
        }
    }
    return ans;
};
