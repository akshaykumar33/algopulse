var sumCounts = function(nums) {
    const n = nums.length;
    const MOD = 1000000007;
    const tree = new Float64Array(4 * n);
    const lazy = new Int32Array(4 * n);

    const queryAndAdd = (node, l, r, ql, qr) => {
        if (ql <= l && r <= qr) {
            const oldSum = tree[node];
            lazy[node] += 1;
            tree[node] += r - l + 1;
            return oldSum;
        }
        if (lazy[node] !== 0) {
            const v = lazy[node];
            const mid = (l + r) >> 1;
            const lc = node << 1;
            const rc = lc | 1;
            lazy[lc] += v;
            tree[lc] += v * (mid - l + 1);
            lazy[rc] += v;
            tree[rc] += v * (r - mid);
            lazy[node] = 0;
        }
        const mid = (l + r) >> 1;
        let res = 0;
        if (ql <= mid) res += queryAndAdd(node << 1, l, mid, ql, qr);
        if (qr > mid) res += queryAndAdd((node << 1) | 1, mid + 1, r, ql, qr);
        tree[node] = tree[node << 1] + tree[(node << 1) | 1];
        return res;
    };

    let maxV = 0;
    for (let i = 0; i < n; i++) {
        if (nums[i] > maxV) maxV = nums[i];
    }
    const lastPos = new Int32Array(maxV + 1).fill(-1);
    let s2 = 0;
    let ans = 0;
    for (let r = 0; r < n; r++) {
        const val = nums[r];
        const l = lastPos[val] + 1;
        lastPos[val] = r;
        const segSum = queryAndAdd(1, 0, n - 1, l, r);
        s2 = (s2 + 2 * segSum + (r - l + 1)) % MOD;
        ans = (ans + s2) % MOD;
    }
    return ans;
};
