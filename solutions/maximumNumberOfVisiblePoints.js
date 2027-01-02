var visiblePoints = function(points, angle, location) {
    const lx = location[0];
    const ly = location[1];
    const radToDeg = 180 / Math.PI;
    let same = 0;
    const ang = [];
    for (let i = 0; i < points.length; i++) {
        const dx = points[i][0] - lx;
        const dy = points[i][1] - ly;
        if (dx === 0 && dy === 0) {
            same++;
        } else {
            ang.push(Math.atan2(dy, dx) * radToDeg);
        }
    }
    ang.sort((a, b) => a - b);
    const m = ang.length;
    for (let i = 0; i < m; i++) {
        ang.push(ang[i] + 360);
    }
    const eps = 1e-9;
    let best = 0;
    let l = 0;
    for (let r = 0; r < ang.length; r++) {
        while (ang[r] - ang[l] > angle + eps) {
            l++;
        }
        const cur = r - l + 1;
        if (cur > best) best = cur;
    }
    if (best > m) best = m;
    return best + same;
};
