var isCovered = function(ranges, left, right) {
    const diff = new Int32Array(52);
    for (let i = 0; i < ranges.length; i++) {
        diff[ranges[i][0]]++;
        diff[ranges[i][1] + 1]--;
    }
    let cur = 0;
    for (let i = 1; i <= right; i++) {
        cur += diff[i];
        if (i >= left && cur === 0) return false;
    }
    return true;
};
