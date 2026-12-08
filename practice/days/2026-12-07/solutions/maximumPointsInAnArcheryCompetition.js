var maximumBobPoints = function(numArrows, aliceArrows) {
    let bestScore = -1;
    let bestMask = 0;
    let bestRem = 0;
    for (let mask = 0; mask < 4096; mask++) {
        let used = 0;
        let score = 0;
        for (let i = 0; i < 12; i++) {
            if ((mask >> i) & 1) {
                used += aliceArrows[i] + 1;
                score += i;
            }
        }
        if (used <= numArrows && score > bestScore) {
            bestScore = score;
            bestMask = mask;
            bestRem = numArrows - used;
        }
    }
    const res = new Array(12).fill(0);
    for (let i = 0; i < 12; i++) {
        if ((bestMask >> i) & 1) res[i] = aliceArrows[i] + 1;
    }
    res[0] += bestRem;
    return res;
};
