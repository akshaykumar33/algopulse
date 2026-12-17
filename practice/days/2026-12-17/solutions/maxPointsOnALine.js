var maxPoints = function(points) {
    const n = points.length;
    if (n <= 2) return n;
    function gcd(a, b) {
        while (b !== 0) { const t = a % b; a = b; b = t; }
        return a;
    }
    let ans = 1;
    for (let i = 0; i < n; i++) {
        const map = new Map();
        let best = 0;
        for (let j = i + 1; j < n; j++) {
            let dx = points[j][0] - points[i][0];
            let dy = points[j][1] - points[i][1];
            if (dx === 0) {
                dy = 1;
            } else if (dy === 0) {
                dx = 1;
            } else {
                if (dx < 0) { dx = -dx; dy = -dy; }
                const g = gcd(Math.abs(dx), Math.abs(dy));
                dx /= g;
                dy /= g;
            }
            const key = dy * 20001 + dx;
            const c = (map.get(key) || 0) + 1;
            map.set(key, c);
            if (c > best) best = c;
        }
        if (best + 1 > ans) ans = best + 1;
    }
    return ans;
};
