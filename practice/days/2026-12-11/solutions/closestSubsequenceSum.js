var minAbsDifference = function(nums, goal) {
    const build = (arr) => {
        const m = arr.length;
        const cap = 1 << m;
        let cur = new Int32Array(cap);
        let nxt = new Int32Array(cap);
        let sz = 1;
        cur[0] = 0;
        for (let i = 0; i < m; i++) {
            const v = arr[i];
            let p = 0;
            let q = 0;
            let k = 0;
            while (p < sz && q < sz) {
                const a = cur[p];
                const b = cur[q] + v;
                if (a <= b) {
                    nxt[k++] = a;
                    p++;
                } else {
                    nxt[k++] = b;
                    q++;
                }
            }
            while (p < sz) nxt[k++] = cur[p++];
            while (q < sz) nxt[k++] = cur[q++] + v;
            const tmp = cur;
            cur = nxt;
            nxt = tmp;
            sz <<= 1;
        }
        return cur;
    };
    const mid = nums.length >> 1;
    const left = build(nums.slice(0, mid));
    const right = build(nums.slice(mid));
    let l = 0;
    let r = right.length - 1;
    let ans = Math.abs(goal);
    while (l < left.length && r >= 0) {
        const sum = left[l] + right[r];
        const diff = Math.abs(sum - goal);
        if (diff < ans) ans = diff;
        if (ans === 0) return 0;
        if (sum < goal) l++;
        else r--;
    }
    return ans;
};
