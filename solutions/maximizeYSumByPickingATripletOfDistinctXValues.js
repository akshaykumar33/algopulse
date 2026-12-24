var maxSumDistinctTriplet = function(x, y) {
    const best = new Map();
    for (let i = 0; i < x.length; i++) {
        const k = x[i];
        const v = y[i];
        const prev = best.get(k);
        if (prev === undefined || v > prev) best.set(k, v);
    }
    if (best.size < 3) return -1;
    let a = -1;
    let b = -1;
    let c = -1;
    for (const v of best.values()) {
        if (v >= a) {
            c = b;
            b = a;
            a = v;
        } else if (v >= b) {
            c = b;
            b = v;
        } else if (v > c) {
            c = v;
        }
    }
    return a + b + c;
};
