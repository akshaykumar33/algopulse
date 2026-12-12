var subStrHash = function(s, power, modulo, k, hashValue) {
    const n = s.length;
    const p = BigInt(power);
    const m = BigInt(modulo);
    const target = BigInt(hashValue);
    let pk = 1n;
    for (let i = 0; i < k; i++) {
        pk = (pk * p) % m;
    }
    let h = 0n;
    let ansIdx = n - k;
    for (let i = n - 1; i >= 0; i--) {
        const v = BigInt(s.charCodeAt(i) - 96);
        h = (h * p + v) % m;
        if (i + k < n) {
            const old = BigInt(s.charCodeAt(i + k) - 96);
            h = (h - (old * pk) % m + m) % m;
        }
        if (i <= n - k && h === target) {
            ansIdx = i;
        }
    }
    return s.slice(ansIdx, ansIdx + k);
};
