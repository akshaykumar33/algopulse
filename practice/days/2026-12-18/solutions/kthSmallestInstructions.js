var kthSmallestPath = function(destination, k) {
    let v = destination[0], h = destination[1];
    const n = v + h;
    const comb = Array.from({ length: n + 1 }, () => new Float64Array(n + 1));
    for (let i = 0; i <= n; i++) {
        comb[i][0] = 1;
        for (let j = 1; j <= i; j++) comb[i][j] = comb[i - 1][j - 1] + comb[i - 1][j];
    }
    let res = '';
    for (let i = 0; i < n; i++) {
        if (h > 0) {
            const c = comb[h + v - 1][h - 1];
            if (k <= c) {
                res += 'H';
                h--;
            } else {
                res += 'V';
                k -= c;
                v--;
            }
        } else {
            res += 'V';
            v--;
        }
    }
    return res;
};
