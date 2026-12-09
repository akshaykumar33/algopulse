var numberOfArrays = function(differences, lower, upper) {
    let cur = 0;
    let minPref = 0;
    let maxPref = 0;
    for (let i = 0; i < differences.length; i++) {
        cur += differences[i];
        if (cur < minPref) minPref = cur;
        if (cur > maxPref) maxPref = cur;
    }
    const count = (upper - lower) - (maxPref - minPref) + 1;
    return count > 0 ? count : 0;
};
