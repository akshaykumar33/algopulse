var maximumXor = function(s, t) {
    const n = s.length;
    let ones = 0;
    for (let i = 0; i < n; i++) {
        if (t.charCodeAt(i) === 49) ones++;
    }
    let zeros = n - ones;
    const res = new Array(n);
    for (let i = 0; i < n; i++) {
        if (s.charCodeAt(i) === 48) {
            if (ones > 0) {
                ones--;
                res[i] = '1';
            } else {
                zeros--;
                res[i] = '0';
            }
        } else {
            if (zeros > 0) {
                zeros--;
                res[i] = '1';
            } else {
                ones--;
                res[i] = '0';
            }
        }
    }
    return res.join('');
};
