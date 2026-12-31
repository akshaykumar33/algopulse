var stoneGameIII = function(stoneValue) {
    const n = stoneValue.length;
    let d1 = 0;
    let d2 = 0;
    let d3 = 0;
    for (let i = n - 1; i >= 0; i--) {
        let best = stoneValue[i] - d1;
        if (i + 1 < n) {
            const take2 = stoneValue[i] + stoneValue[i + 1] - d2;
            if (take2 > best) best = take2;
        }
        if (i + 2 < n) {
            const take3 = stoneValue[i] + stoneValue[i + 1] + stoneValue[i + 2] - d3;
            if (take3 > best) best = take3;
        }
        d3 = d2;
        d2 = d1;
        d1 = best;
    }
    if (d1 > 0) return 'Alice';
    if (d1 < 0) return 'Bob';
    return 'Tie';
};
