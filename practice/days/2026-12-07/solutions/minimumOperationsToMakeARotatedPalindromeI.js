var minOperations = function(s) {
    const n = s.length;
    const codes = new Int32Array(n);
    for (let i = 0; i < n; i++) codes[i] = s.charCodeAt(i) - 97;
    const half = n >> 1;
    let ans = Infinity;
    for (let r = 0; r < n; r++) {
        let cost = r;
        for (let i = 0; i < half; i++) {
            const a = codes[(r + i) % n];
            const b = codes[(r + n - 1 - i) % n];
            const d1 = (a - b + 26) % 26;
            const d2 = 26 - d1;
            cost += d1 < d2 ? d1 : d2;
            if (cost >= ans) break;
        }
        if (cost < ans) ans = cost;
    }
    return ans;
};
