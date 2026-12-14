var maxSizeSlices = function(slices) {
    const m = slices.length;
    const n = (m / 3) | 0;
    const solveRange = (l, r) => {
        const len = r - l + 1;
        let p2 = new Int32Array(n + 1);
        let p1 = new Int32Array(n + 1);
        let cur = new Int32Array(n + 1);
        for (let i = 0; i < len; i++) {
            const v = slices[l + i];
            const maxJ = i + 1 < n ? i + 1 : n;
            cur[0] = 0;
            for (let j = 1; j <= maxJ; j++) {
                const take = p2[j - 1] + v;
                cur[j] = p1[j] > take ? p1[j] : take;
            }
            const tmp = p2;
            p2 = p1;
            p1 = cur;
            cur = tmp;
            cur.fill(0);
        }
        return p1[n];
    };
    const a = solveRange(0, m - 2);
    const b = solveRange(1, m - 1);
    return a > b ? a : b;
};
