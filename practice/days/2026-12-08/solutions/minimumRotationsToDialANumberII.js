var minRotations = function(n, s) {
    function dist(a, b) {
        const d = Math.abs(a - b);
        return d < 10 - d ? d : 10 - d;
    }
    let base = dist(0, +s[0]);
    for (let i = 0; i < n - 1; i++) {
        base += dist(+s[i], +s[i + 1]);
    }
    let best = base;
    const last = +s[n - 1];
    best = Math.min(best, base - dist(0, +s[0]) + dist(0, last));
    for (let k = 1; k < n; k++) {
        const cand = base - dist(+s[k - 1], +s[k]) + dist(+s[k - 1], last);
        if (cand < best) best = cand;
    }
    return best;
};
