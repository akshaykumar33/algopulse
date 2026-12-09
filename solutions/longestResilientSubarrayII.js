var resilientSubarray = function(nums, k) {
    const gcd = (a, b) => {
        while (b !== 0) {
            const t = a % b;
            a = b;
            b = t;
        }
        return a;
    };

    const n = nums.length;
    let ans = 1;
    let i = 0;
    while (i < n) {
        const c = nums[i] % k;
        let j = i + 1;
        while (j < n && nums[j] % k === c) {
            j++;
        }
        const runLen = j - i;
        const step = c === 0 ? 1 : Math.floor(k / gcd(c, k));
        const best = 1 + Math.floor((runLen - 1) / step) * step;
        if (best > ans) ans = best;
        i = j;
    }
    return ans;
};
