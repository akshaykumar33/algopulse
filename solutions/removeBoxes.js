var removeBoxes = function(boxes) {
    const col = [];
    const cnt = [];
    for (let i = 0; i < boxes.length; i++) {
        if (col.length > 0 && col[col.length - 1] === boxes[i]) {
            cnt[cnt.length - 1]++;
        } else {
            col.push(boxes[i]);
            cnt.push(1);
        }
    }
    const m = col.length;
    const n = boxes.length;
    const stride = n + 1;
    const memo = new Int32Array(m * m * stride).fill(-1);
    const solve = (l, r, k) => {
        if (l > r) return 0;
        const key = (l * m + r) * stride + k;
        if (memo[key] !== -1) return memo[key];
        const len = k + cnt[l];
        let best = len * len + solve(l + 1, r, 0);
        const c = col[l];
        for (let p = l + 1; p <= r; p++) {
            if (col[p] === c) {
                const cand = solve(l + 1, p - 1, 0) + solve(p, r, len);
                if (cand > best) best = cand;
            }
        }
        memo[key] = best;
        return best;
    };
    return solve(0, m - 1, 0);
};
