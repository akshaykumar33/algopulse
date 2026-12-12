var fallingSquares = function(positions) {
    const n = positions.length;
    const lefts = new Int32Array(n);
    const rights = new Int32Array(n);
    const heights = new Int32Array(n);
    const ans = new Array(n);
    let maxH = 0;
    for (let i = 0; i < n; i++) {
        const l = positions[i][0];
        const s = positions[i][1];
        const r = l + s;
        let base = 0;
        for (let j = 0; j < i; j++) {
            if (lefts[j] < r && l < rights[j]) {
                if (heights[j] > base) base = heights[j];
            }
        }
        const h = base + s;
        lefts[i] = l;
        rights[i] = r;
        heights[i] = h;
        if (h > maxH) maxH = h;
        ans[i] = maxH;
    }
    return ans;
};
