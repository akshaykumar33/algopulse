var DetectSquares = function() {
    this.byX = new Map();
};

DetectSquares.prototype.add = function(point) {
    const x = point[0];
    const y = point[1];
    let col = this.byX.get(x);
    if (!col) {
        col = new Map();
        this.byX.set(x, col);
    }
    col.set(y, (col.get(y) || 0) + 1);
};

DetectSquares.prototype.count = function(point) {
    const qx = point[0];
    const qy = point[1];
    const col = this.byX.get(qx);
    if (!col) return 0;

    let ans = 0;
    for (const [y, c1] of col) {
        if (y === qy) continue;
        const d = Math.abs(y - qy);
        const left = this.byX.get(qx - d);
        if (left) {
            ans += c1 * (left.get(qy) || 0) * (left.get(y) || 0);
        }
        const right = this.byX.get(qx + d);
        if (right) {
            ans += c1 * (right.get(qy) || 0) * (right.get(y) || 0);
        }
    }
    return ans;
};
