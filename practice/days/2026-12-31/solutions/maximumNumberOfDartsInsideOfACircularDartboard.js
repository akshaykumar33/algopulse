var numPoints = function(darts, r) {
    const n = darts.length;
    const r2 = r * r;
    const limit = 4 * r2;
    const eps = 1e-7;
    let ans = 1;
    const count = (cx, cy) => {
        let cnt = 0;
        for (let k = 0; k < n; k++) {
            const dx = darts[k][0] - cx;
            const dy = darts[k][1] - cy;
            if (dx * dx + dy * dy <= r2 + eps) cnt++;
        }
        return cnt;
    };
    for (let i = 0; i < n; i++) {
        const x1 = darts[i][0];
        const y1 = darts[i][1];
        for (let j = i + 1; j < n; j++) {
            const x2 = darts[j][0];
            const y2 = darts[j][1];
            const dx = x2 - x1;
            const dy = y2 - y1;
            const d2 = dx * dx + dy * dy;
            if (d2 > limit) continue;
            const mx = (x1 + x2) / 2;
            const my = (y1 + y2) / 2;
            if (d2 === limit) {
                const c = count(mx, my);
                if (c > ans) ans = c;
                continue;
            }
            const d = Math.sqrt(d2);
            const h = Math.sqrt(Math.max(0, r2 - d2 / 4));
            const px = -dy / d;
            const py = dx / d;
            const c1 = count(mx + h * px, my + h * py);
            if (c1 > ans) ans = c1;
            const c2 = count(mx - h * px, my - h * py);
            if (c2 > ans) ans = c2;
        }
    }
    return ans;
};
