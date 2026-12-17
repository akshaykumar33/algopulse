var countSubarrays = function(nums, k) {
    let ans = 0;
    let prev = new Map();
    for (const x of nums) {
        const cur = new Map();
        cur.set(x, (cur.get(x) || 0) + 1);
        for (const [val, cnt] of prev) {
            const nv = val & x;
            cur.set(nv, (cur.get(nv) || 0) + cnt);
        }
        ans += cur.get(k) || 0;
        prev = cur;
    }
    return ans;
};
