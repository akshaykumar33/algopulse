var stoneGameVI = function(aliceValues, bobValues) {
    const n = aliceValues.length;
    const idx = Array.from({ length: n }, (_, i) => i);
    idx.sort((i, j) => (aliceValues[j] + bobValues[j]) - (aliceValues[i] + bobValues[i]));
    let diff = 0;
    for (let t = 0; t < n; t++) {
        const i = idx[t];
        if ((t & 1) === 0) diff += aliceValues[i];
        else diff -= bobValues[i];
    }
    if (diff > 0) return 1;
    if (diff < 0) return -1;
    return 0;
};
