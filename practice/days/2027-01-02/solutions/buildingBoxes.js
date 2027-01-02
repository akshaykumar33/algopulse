var minimumBoxes = function(n) {
    let cur = 0;
    let base = 0;
    let k = 0;
    while (cur + ((k + 1) * (k + 2)) / 2 <= n) {
        k++;
        base += k;
        cur += base;
    }
    let extra = 0;
    while (cur < n) {
        extra++;
        cur += extra;
    }
    return base + extra;
};
