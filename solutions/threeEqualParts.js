var threeEqualParts = function(arr) {
    const n = arr.length;
    let ones = 0;
    for (let i = 0; i < n; i++) {
        if (arr[i] === 1) ones++;
    }
    if (ones === 0) return [0, 2];
    if (ones % 3 !== 0) return [-1, -1];
    const each = ones / 3;
    let p1 = -1;
    let p2 = -1;
    let p3 = -1;
    let cnt = 0;
    for (let i = 0; i < n; i++) {
        if (arr[i] === 1) {
            cnt++;
            if (cnt === 1) p1 = i;
            else if (cnt === each + 1) p2 = i;
            else if (cnt === 2 * each + 1) p3 = i;
        }
    }
    const len = n - p3;
    if (p1 + len > p2 || p2 + len > p3) return [-1, -1];
    for (let k = 0; k < len; k++) {
        if (arr[p1 + k] !== arr[p3 + k] || arr[p2 + k] !== arr[p3 + k]) {
            return [-1, -1];
        }
    }
    return [p1 + len - 1, p2 + len];
};
