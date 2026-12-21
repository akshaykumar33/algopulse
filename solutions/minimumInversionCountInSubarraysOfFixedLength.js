var minInversionCount = function(nums, k) {
    if (k === 1) return 0;
    const n = nums.length;
    const sorted = nums.slice().sort((a, b) => a - b);
    const vals = [];
    for (let i = 0; i < n; i++) {
        if (i === 0 || sorted[i] !== sorted[i - 1]) vals.push(sorted[i]);
    }
    const U = vals.length;
    const comp = new Int32Array(n);
    for (let i = 0; i < n; i++) {
        const x = nums[i];
        let lo = 0;
        let hi = U - 1;
        while (lo < hi) {
            const mid = (lo + hi) >> 1;
            if (vals[mid] < x) lo = mid + 1;
            else hi = mid;
        }
        comp[i] = lo + 1;
    }

    const bit = new Int32Array(U + 2);
    const add = (i, d) => {
        for (; i <= U; i += i & -i) bit[i] += d;
    };
    const sum = (i) => {
        let s = 0;
        for (; i > 0; i -= i & -i) s += bit[i];
        return s;
    };

    let cur = 0;
    for (let i = 0; i < k; i++) {
        const x = comp[i];
        cur += i - sum(x);
        add(x, 1);
    }
    let ans = cur;
    for (let i = k; i < n; i++) {
        const out = comp[i - k];
        cur -= sum(out - 1);
        add(out, -1);
        const inp = comp[i];
        cur += (k - 1) - sum(inp);
        add(inp, 1);
        if (cur < ans) ans = cur;
    }
    return ans;
};
