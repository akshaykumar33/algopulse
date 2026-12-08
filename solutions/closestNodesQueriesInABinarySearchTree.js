var closestNodes = function(root, queries) {
    const vals = [];
    const stk = [];
    let cur = root;
    while (cur !== null || stk.length > 0) {
        while (cur !== null) {
            stk.push(cur);
            cur = cur.left;
        }
        cur = stk.pop();
        vals.push(cur.val);
        cur = cur.right;
    }
    const n = vals.length;
    const ans = new Array(queries.length);
    for (let i = 0; i < queries.length; i++) {
        const q = queries[i];
        let lo = 0, hi = n - 1, pos = n;
        while (lo <= hi) {
            const mid = (lo + hi) >> 1;
            if (vals[mid] >= q) {
                pos = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        const mx = pos < n ? vals[pos] : -1;
        const mn = mx === q ? q : (pos > 0 ? vals[pos - 1] : -1);
        ans[i] = [mn, mx];
    }
    return ans;
};
