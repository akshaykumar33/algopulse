var maxSubarraySum = function(nums) {
    const n = nums.length;
    let mx = -Infinity;
    for (const x of nums) if (x > mx) mx = x;
    if (mx <= 0) return mx;
    const pos = new Map();
    for (let i = 0; i < n; i++) {
        if (nums[i] < 0) {
            if (!pos.has(nums[i])) pos.set(nums[i], []);
            pos.get(nums[i]).push(i);
        }
    }
    const size = 4 * n;
    const tot = new Float64Array(size);
    const pref = new Float64Array(size);
    const suff = new Float64Array(size);
    const best = new Float64Array(size);
    function pull(node) {
        const l = node << 1, r = l | 1;
        tot[node] = tot[l] + tot[r];
        pref[node] = Math.max(pref[l], tot[l] + pref[r]);
        suff[node] = Math.max(suff[r], tot[r] + suff[l]);
        best[node] = Math.max(best[l], best[r], suff[l] + pref[r]);
    }
    function build(node, l, r) {
        if (l === r) {
            tot[node] = pref[node] = suff[node] = best[node] = nums[l];
            return;
        }
        const mid = (l + r) >> 1;
        build(node << 1, l, mid);
        build((node << 1) | 1, mid + 1, r);
        pull(node);
    }
    function update(node, l, r, idx, val) {
        if (l === r) {
            tot[node] = pref[node] = suff[node] = best[node] = val;
            return;
        }
        const mid = (l + r) >> 1;
        if (idx <= mid) update(node << 1, l, mid, idx, val);
        else update((node << 1) | 1, mid + 1, r, idx, val);
        pull(node);
    }
    build(1, 0, n - 1);
    let ans = best[1];
    for (const [val, idxs] of pos) {
        for (const i of idxs) update(1, 0, n - 1, i, 0);
        if (best[1] > ans) ans = best[1];
        for (const i of idxs) update(1, 0, n - 1, i, val);
    }
    return ans;
};
