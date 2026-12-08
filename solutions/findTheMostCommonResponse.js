var findCommonResponse = function(responses) {
    const freq = new Map();
    for (let i = 0; i < responses.length; i++) {
        const day = new Set(responses[i]);
        for (const r of day) {
            freq.set(r, (freq.get(r) || 0) + 1);
        }
    }
    let best = '';
    let bestCnt = -1;
    for (const [k, c] of freq.entries()) {
        if (c > bestCnt || (c === bestCnt && k < best)) {
            bestCnt = c;
            best = k;
        }
    }
    return best;
};
