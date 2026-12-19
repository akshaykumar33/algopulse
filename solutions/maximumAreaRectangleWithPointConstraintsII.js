var maxRectangleArea = function(xCoord, yCoord) {
    const n = xCoord.length;
    const ys = Array.from(new Set(yCoord)).sort((a, b) => a - b);
    const yMap = new Map();
    for (let i = 0; i < ys.length; i++) yMap.set(ys[i], i + 1);
    const M = ys.length;
    const pts = Array.from({ length: n }, (_, i) => [xCoord[i], yCoord[i], yMap.get(yCoord[i])]);
    pts.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const tree = new Int32Array(4 * (M + 2)).fill(-1);
    function update(node, l, r, idx, val) {
        if (l === r) { tree[node] = val; return; }
        const mid = (l + r) >> 1;
        if (idx <= mid) update(node << 1, l, mid, idx, val);
        else update((node << 1) | 1, mid + 1, r, idx, val);
        tree[node] = Math.max(tree[node << 1], tree[(node << 1) | 1]);
    }
    function query(node, l, r, ql, qr) {
        if (ql > qr || qr < l || ql > r) return -1;
        if (ql <= l && r <= qr) return tree[node];
        const mid = (l + r) >> 1;
        return Math.max(query(node << 1, l, mid, ql, qr), query((node << 1) | 1, mid + 1, r, ql, qr));
    }
    const lastX = new Int32Array(M + 2).fill(-1);
    let ans = -1;
    let i = 0;
    while (i < n) {
        let j = i;
        while (j < n && pts[j][0] === pts[i][0]) j++;
        const x = pts[i][0];
        for (let k = i; k + 1 < j; k++) {
            const [, y1, yi1] = pts[k];
            const [, y2, yi2] = pts[k + 1];
            const px = lastX[yi1];
            if (px !== -1 && px === lastX[yi2]) {
                const maxMid = query(1, 1, M, yi1 + 1, yi2 - 1);
                if (maxMid < px) {
                    const area = (x - px) * (y2 - y1);
                    if (area > ans) ans = area;
                }
            }
        }
        for (let k = i; k < j; k++) {
            const yi = pts[k][2];
            lastX[yi] = x;
            update(1, 1, M, yi, x);
        }
        i = j;
    }
    return ans;
};
