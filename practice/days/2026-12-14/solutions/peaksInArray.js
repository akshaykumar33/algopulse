var countOfPeaks = function(nums, queries) {
    const n = nums.length;
    const bit = new Int32Array(n + 1);
    const peak = new Uint8Array(n);
    const add = (i, d) => {
        for (let x = i + 1; x <= n; x += x & -x) bit[x] += d;
    };
    const sum = (i) => {
        let s = 0;
        for (let x = i + 1; x > 0; x -= x & -x) s += bit[x];
        return s;
    };
    const updatePeak = (i) => {
        if (i <= 0 || i >= n - 1) return;
        const np = nums[i] > nums[i - 1] && nums[i] > nums[i + 1] ? 1 : 0;
        if (np !== peak[i]) {
            add(i, np - peak[i]);
            peak[i] = np;
        }
    };
    for (let i = 1; i < n - 1; i++) updatePeak(i);
    const ans = [];
    for (let i = 0; i < queries.length; i++) {
        const q = queries[i];
        if (q[0] === 1) {
            const l = q[1];
            const r = q[2];
            if (r - l < 2) ans.push(0);
            else ans.push(sum(r - 1) - sum(l));
        } else {
            const idx = q[1];
            nums[idx] = q[2];
            updatePeak(idx - 1);
            updatePeak(idx);
            updatePeak(idx + 1);
        }
    }
    return ans;
};
