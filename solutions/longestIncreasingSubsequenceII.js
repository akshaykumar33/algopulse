var lengthOfLIS = function(nums, k) {
    let maxV = 0;
    for (let i = 0; i < nums.length; i++) {
        if (nums[i] > maxV) maxV = nums[i];
    }
    const size = maxV + 1;
    const seg = new Int32Array(size * 2);

    const query = (l, r) => {
        let res = 0;
        let a = l + size;
        let b = r + size;
        while (a <= b) {
            if (a & 1) {
                if (seg[a] > res) res = seg[a];
                a++;
            }
            if (!(b & 1)) {
                if (seg[b] > res) res = seg[b];
                b--;
            }
            a >>= 1;
            b >>= 1;
        }
        return res;
    };

    const update = (pos, val) => {
        let i = pos + size;
        if (seg[i] >= val) return;
        seg[i] = val;
        for (i >>= 1; i >= 1; i >>= 1) {
            const m = seg[i << 1] > seg[(i << 1) | 1] ? seg[i << 1] : seg[(i << 1) | 1];
            if (seg[i] === m) break;
            seg[i] = m;
        }
    };

    let ans = 0;
    for (let i = 0; i < nums.length; i++) {
        const x = nums[i];
        const l = x - k > 1 ? x - k : 1;
        const best = x > 1 ? query(l, x - 1) : 0;
        const cur = best + 1;
        update(x, cur);
        if (cur > ans) ans = cur;
    }
    return ans;
};
