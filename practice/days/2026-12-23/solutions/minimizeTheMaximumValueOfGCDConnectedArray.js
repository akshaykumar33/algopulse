var minimumMaxValue = function(n, index, value) {
    if (value === 1) return -1;
    let p = value;
    if ((value & 1) === 0) {
        p = 2;
    } else {
        for (let d = 3; d * d <= value; d += 2) {
            if (value % d === 0) {
                p = d;
                break;
            }
        }
    }
    const left = index;
    const right = n - 1 - index;
    if (left > 0 && value - p < 2 * left) return -1;
    if (right === 0) return value;
    return value + p + 2 * (right - 1);
};
