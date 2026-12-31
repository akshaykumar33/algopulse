var getMinDistSum = function(positions) {
    const n = positions.length;
    if (n <= 1) return 0;

    const totalDist = (cx, cy) => {
        let s = 0;
        for (let i = 0; i < n; i++) {
            const dx = cx - positions[i][0];
            const dy = cy - positions[i][1];
            s += Math.hypot(dx, dy);
        }
        return s;
    };

    let x = 0;
    let y = 0;
    let best = Infinity;
    for (let i = 0; i < n; i++) {
        x += positions[i][0];
        y += positions[i][1];
        const d = totalDist(positions[i][0], positions[i][1]);
        if (d < best) best = d;
    }
    x /= n;
    y /= n;
    const initD = totalDist(x, y);
    if (initD < best) best = initD;

    const epsList = [1, 1e-2, 1e-4, 1e-6, 1e-8, 1e-10, 1e-12];
    for (let e = 0; e < epsList.length; e++) {
        const eps2 = epsList[e] * epsList[e];
        for (let iter = 0; iter < 500; iter++) {
            let numX = 0;
            let numY = 0;
            let den = 0;
            for (let i = 0; i < n; i++) {
                const px = positions[i][0];
                const py = positions[i][1];
                const dx = x - px;
                const dy = y - py;
                const w = 1 / Math.sqrt(dx * dx + dy * dy + eps2);
                numX += px * w;
                numY += py * w;
                den += w;
            }
            const nx = numX / den;
            const ny = numY / den;
            const move = Math.hypot(nx - x, ny - y);
            x = nx;
            y = ny;
            if (move < 1e-9) break;
        }
        const cur = totalDist(x, y);
        if (cur < best) best = cur;
    }

    return best;
};
