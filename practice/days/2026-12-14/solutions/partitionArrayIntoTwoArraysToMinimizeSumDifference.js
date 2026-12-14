var minimumDifference = function(nums) {
    const n = nums.length >> 1;
    let total = 0;
    for (let i = 0; i < nums.length; i++) total += nums[i];

    const buildSums = (offset) => {
        const buckets = Array.from({ length: n + 1 }, () => []);
        const totalMasks = 1 << n;
        for (let mask = 0; mask < totalMasks; mask++) {
            let s = 0;
            let cnt = 0;
            for (let b = 0; b < n; b++) {
                if ((mask & (1 << b)) !== 0) {
                    s += nums[offset + b];
                    cnt++;
                }
            }
            buckets[cnt].push(s);
        }
        return buckets;
    };

    const left = buildSums(0);
    const right = buildSums(n);
    let ans = Infinity;
    for (let k = 0; k <= n; k++) {
        const lArr = left[k];
        const rArr = right[n - k];
        rArr.sort((a, b) => a - b);
        const rLen = rArr.length;
        for (let i = 0; i < lArr.length; i++) {
            const s1 = lArr[i];
            const target = total / 2 - s1;
            let lo = 0;
            let hi = rLen;
            while (lo < hi) {
                const mid = (lo + hi) >> 1;
                if (rArr[mid] < target) lo = mid + 1;
                else hi = mid;
            }
            if (lo < rLen) {
                const diff = Math.abs(total - 2 * (s1 + rArr[lo]));
                if (diff < ans) ans = diff;
            }
            if (lo > 0) {
                const diff = Math.abs(total - 2 * (s1 + rArr[lo - 1]));
                if (diff < ans) ans = diff;
            }
            if (ans === 0) return 0;
        }
    }
    return ans;
};
