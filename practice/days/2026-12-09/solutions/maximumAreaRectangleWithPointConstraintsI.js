var maxRectangleArea = function(points) {
    const n = points.length;
    const set = new Set();
    for (let i = 0; i < n; i++) {
        set.add(points[i][0] * 101 + points[i][1]);
    }
    let ans = -1;
    for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
            const x1 = Math.min(points[i][0], points[j][0]);
            const x2 = Math.max(points[i][0], points[j][0]);
            const y1 = Math.min(points[i][1], points[j][1]);
            const y2 = Math.max(points[i][1], points[j][1]);
            if (x1 === x2 || y1 === y2) continue;
            if (!set.has(x1 * 101 + y1) || !set.has(x1 * 101 + y2) || !set.has(x2 * 101 + y1) || !set.has(x2 * 101 + y2)) {
                continue;
            }
            let ok = true;
            for (let k = 0; k < n; k++) {
                const px = points[k][0];
                const py = points[k][1];
                if (px >= x1 && px <= x2 && py >= y1 && py <= y2) {
                    if ((px !== x1 && px !== x2) || (py !== y1 && py !== y2)) {
                        ok = false;
                        break;
                    }
                }
            }
            if (ok) {
                const area = (x2 - x1) * (y2 - y1);
                if (area > ans) ans = area;
            }
        }
    }
    return ans;
};
