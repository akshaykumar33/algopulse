var countPalindromes = function(s) {
    const n = s.length;
    if (n < 5) return 0;
    const MOD = 1000000007;
    const suff = new Int32Array(n * 100);
    const rDigit = new Int32Array(10);
    const rPair = new Int32Array(100);
    for (let i = n - 1; i >= 0; i--) {
        const off = i * 100;
        for (let p = 0; p < 100; p++) suff[off + p] = rPair[p];
        const d = s.charCodeAt(i) - 48;
        for (let x = 0; x < 10; x++) {
            rPair[x * 10 + d] += rDigit[x];
        }
        rDigit[d]++;
    }
    const lDigit = new Int32Array(10);
    const lPair = new Int32Array(100);
    let ans = 0;
    for (let i = 0; i < n; i++) {
        if (i >= 2 && i <= n - 3) {
            const off = i * 100;
            for (let p = 0; p < 100; p++) {
                const a = lPair[p];
                const b = suff[off + p];
                if (a > 0 && b > 0) {
                    ans = (ans + (a * b) % MOD) % MOD;
                }
            }
        }
        const d = s.charCodeAt(i) - 48;
        for (let x = 0; x < 10; x++) {
            lPair[x * 10 + d] += lDigit[x];
        }
        lDigit[d]++;
    }
    return ans;
};
