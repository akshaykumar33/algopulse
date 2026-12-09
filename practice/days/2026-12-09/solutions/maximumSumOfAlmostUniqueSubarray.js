var maxSum = function(nums, m, k) {
    const n = nums.length;
    const freq = new Map();
    let sum = 0;
    let ans = 0;
    for (let i = 0; i < n; i++) {
        const v = nums[i];
        sum += v;
        freq.set(v, (freq.get(v) || 0) + 1);
        if (i >= k) {
            const out = nums[i - k];
            sum -= out;
            const c = freq.get(out) - 1;
            if (c === 0) freq.delete(out);
            else freq.set(out, c);
        }
        if (i >= k - 1 && freq.size >= m) {
            if (sum > ans) ans = sum;
        }
    }
    return ans;
};
