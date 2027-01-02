var maxWidthOfVerticalArea = function(points) {
    const n = points.length;
    const xs = new Int32Array(n);
    for (let i = 0; i < n; i++) {
        xs[i] = points[i][0];
    }
    xs.sort();
    let ans = 0;
    for (let i = 1; i < n; i++) {
        const diff = xs[i] - xs[i - 1];
        if (diff > ans) ans = diff;
    }
    return ans;
};
