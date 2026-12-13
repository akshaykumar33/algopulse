var outerTrees = function(trees) {
    const n = trees.length;
    if (n <= 3) return trees;
    const pts = trees.slice().sort((a, b) => a[0] !== b[0] ? a[0] - b[0] : a[1] - b[1]);
    const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
    const lower = [];
    for (let i = 0; i < n; i++) {
        const p = pts[i];
        while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) < 0) {
            lower.pop();
        }
        lower.push(p);
    }
    const upper = [];
    for (let i = n - 1; i >= 0; i--) {
        const p = pts[i];
        while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) < 0) {
            upper.pop();
        }
        upper.push(p);
    }
    const seen = new Set();
    const res = [];
    for (let i = 0; i < lower.length; i++) {
        const p = lower[i];
        const key = p[0] * 100000 + p[1];
        if (!seen.has(key)) {
            seen.add(key);
            res.push(p);
        }
    }
    for (let i = 0; i < upper.length; i++) {
        const p = upper[i];
        const key = p[0] * 100000 + p[1];
        if (!seen.has(key)) {
            seen.add(key);
            res.push(p);
        }
    }
    return res;
};
