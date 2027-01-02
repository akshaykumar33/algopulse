var countPairs = function(n, edges, queries) {
    const deg = new Int32Array(n + 1);
    const shared = new Map();
    const stride = n + 1;
    for (let i = 0; i < edges.length; i++) {
        let u = edges[i][0];
        let v = edges[i][1];
        deg[u]++;
        deg[v]++;
        if (u > v) {
            const t = u;
            u = v;
            v = t;
        }
        const key = u * stride + v;
        shared.set(key, (shared.get(key) || 0) + 1);
    }
    const sorted = new Int32Array(n);
    for (let i = 1; i <= n; i++) {
        sorted[i - 1] = deg[i];
    }
    sorted.sort((a, b) => a - b);
    const sharedKeys = [];
    const sharedVals = [];
    for (const [k, c] of shared) {
        sharedKeys.push(k);
        sharedVals.push(c);
    }
    const ans = new Array(queries.length);
    for (let qi = 0; qi < queries.length; qi++) {
        const q = queries[qi];
        let total = 0;
        let l = 0;
        let r = n - 1;
        while (l < r) {
            if (sorted[l] + sorted[r] > q) {
                total += r - l;
                r--;
            } else {
                l++;
            }
        }
        for (let i = 0; i < sharedKeys.length; i++) {
            const key = sharedKeys[i];
            const c = sharedVals[i];
            const u = Math.floor(key / stride);
            const v = key - u * stride;
            const s = deg[u] + deg[v];
            if (s > q && s - c <= q) {
                total--;
            }
        }
        ans[qi] = total;
    }
    return ans;
};
