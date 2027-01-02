var largestAltitude = function(gain) {
    let cur = 0;
    let best = 0;
    for (let i = 0; i < gain.length; i++) {
        cur += gain[i];
        if (cur > best) best = cur;
    }
    return best;
};
