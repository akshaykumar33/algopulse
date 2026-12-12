var maximumSegmentSum = function(nums, removeQueries) {
    const n = nums.length;
    const parent = new Int32Array(n);
    const active = new Uint8Array(n);
    const segSum = new Float64Array(n);
    for (let i = 0; i < n; i++) parent[i] = i;

    const find = (x) => {
        while (parent[x] !== x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    };

    const unite = (a, b) => {
        let ra = find(a);
        let rb = find(b);
        if (ra === rb) return ra;
        parent[rb] = ra;
        segSum[ra] += segSum[rb];
        return ra;
    };

    const ans = new Array(n);
    let best = 0;
    for (let i = n - 1; i >= 0; i--) {
        ans[i] = best;
        const idx = removeQueries[i];
        active[idx] = 1;
        segSum[idx] = nums[idx];
        let root = idx;
        if (idx > 0 && active[idx - 1]) root = unite(root, idx - 1);
        if (idx + 1 < n && active[idx + 1]) root = unite(root, idx + 1);
        if (segSum[root] > best) best = segSum[root];
    }
    return ans;
};
