var countGood = function(nums, k) {
    const n = nums.length;
    const freq = new Map();
    let pairs = 0;
    let ans = 0;
    let l = 0;
    for (let r = 0; r < n; r++) {
        const v = nums[r];
        const c = freq.get(v) || 0;
        pairs += c;
        freq.set(v, c + 1);
        while (pairs >= k) {
            ans += n - r;
            const lv = nums[l];
            const lc = freq.get(lv) - 1;
            freq.set(lv, lc);
            pairs -= lc;
            l++;
        }
    }
    return ans;
};
