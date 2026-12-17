var medianOfUniquenessArray = function(nums) {
    const n = nums.length;
    const total = (n * (n + 1)) / 2;
    const target = Math.ceil(total / 2);
    let lo = 1, hi = n;
    const freq = new Map();
    function countAtMost(k) {
        freq.clear();
        let l = 0, distinct = 0, cnt = 0;
        for (let r = 0; r < n; r++) {
            const v = nums[r];
            const c = freq.get(v) || 0;
            if (c === 0) distinct++;
            freq.set(v, c + 1);
            while (distinct > k) {
                const lv = nums[l++];
                const lc = freq.get(lv) - 1;
                freq.set(lv, lc);
                if (lc === 0) distinct--;
            }
            cnt += r - l + 1;
        }
        return cnt;
    }
    while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (countAtMost(mid) >= target) hi = mid;
        else lo = mid + 1;
    }
    return lo;
};
