var extremumRatioSum = function(nums) {
    const n = nums.length;
    const leftMin = new Int32Array(n);
    const rightMin = new Int32Array(n);
    const stk = new Int32Array(n);
    let top = 0;

    for (let i = 0; i < n; i++) {
        while (top > 0 && nums[stk[top - 1]] > nums[i]) top--;
        leftMin[i] = top > 0 ? stk[top - 1] : -1;
        stk[top++] = i;
    }
    top = 0;
    for (let i = n - 1; i >= 0; i--) {
        while (top > 0 && nums[stk[top - 1]] > nums[i]) top--;
        rightMin[i] = top > 0 ? stk[top - 1] : n;
        stk[top++] = i;
    }

    let size = 1;
    while (size < n) size <<= 1;
    const seg = new Int32Array(size << 1);
    for (let i = 0; i < n; i++) seg[size + i] = nums[i];
    for (let p = size - 1; p >= 1; p--) {
        const a = seg[p << 1];
        const b = seg[(p << 1) | 1];
        seg[p] = a > b ? a : b;
    }

    function findLastGE(node, nl, nr, ql, qr, val) {
        if (nr < ql || nl > qr || seg[node] < val) return -1;
        if (nl === nr) return nl;
        const mid = (nl + nr) >> 1;
        const rChild = (node << 1) | 1;
        if (mid < qr && seg[rChild] >= val) {
            const res = findLastGE(rChild, mid + 1, nr, ql, qr, val);
            if (res !== -1) return res;
        }
        return findLastGE(node << 1, nl, mid, ql, qr, val);
    }

    function findFirstGE(node, nl, nr, ql, qr, val) {
        if (nr < ql || nl > qr || seg[node] < val) return -1;
        if (nl === nr) return nl;
        const mid = (nl + nr) >> 1;
        const lChild = node << 1;
        if (ql <= mid && seg[lChild] >= val) {
            const res = findFirstGE(lChild, nl, mid, ql, qr, val);
            if (res !== -1) return res;
        }
        return findFirstGE((node << 1) | 1, mid + 1, nr, ql, qr, val);
    }

    let ans = 0;
    for (let i = 0; i < n; i++) {
        const L = leftMin[i] + 1;
        const R = rightMin[i] - 1;
        const v = nums[i];
        const total = (i - L + 1) * (R - i + 1);
        ans += total;

        let q = 2;
        while (true) {
            const threshold = q * v;
            const lG = i > L ? findLastGE(1, 0, size - 1, L, i - 1, threshold) : -1;
            const rG = i < R ? findFirstGE(1, 0, size - 1, i + 1, R, threshold) : -1;
            const lb = lG !== -1 ? lG : L - 1;
            const rb = rG !== -1 ? rG : R + 1;
            const good = total - (i - lb) * (rb - i);
            if (good === 0) break;

            let nextVal = Infinity;
            if (lG !== -1 && nums[lG] < nextVal) nextVal = nums[lG];
            if (rG !== -1 && nums[rG] < nextVal) nextVal = nums[rG];
            const maxQ = Math.floor(nextVal / v);
            ans += (maxQ - q + 1) * good;
            q = maxQ + 1;
        }
    }

    return ans;
};
