var minRectanglesToCoverPoints = function(points, w) {
    const n = points.length;
    const xs = new Int32Array(n);
    for (let i = 0; i < n; i++) xs[i] = points[i][0];
    xs.sort();
    let ans = 0;
    let end = -1;
    for (let i = 0; i < n; i++) {
        if (xs[i] > end) {
            ans++;
            end = xs[i] + w;
        }
    }
    return ans;
};
