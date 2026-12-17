var processStr = function(s, k) {
    let len = 0n;
    const n = s.length;
    const lengths = new Array(n);
    for (let i = 0; i < n; i++) {
        const ch = s[i];
        if (ch === '*') {
            if (len > 0n) len--;
        } else if (ch === '#') {
            len *= 2n;
        } else if (ch === '%') {
        } else {
            len++;
        }
        lengths[i] = len;
    }
    let K = BigInt(k);
    if (K >= len) return '.';
    for (let i = n - 1; i >= 0; i--) {
        const ch = s[i];
        const curLen = lengths[i];
        if (ch === '*') {
        } else if (ch === '#') {
            const half = curLen >> 1n;
            if (K >= half) K -= half;
        } else if (ch === '%') {
            K = curLen - 1n - K;
        } else {
            if (K === curLen - 1n) return ch;
        }
    }
    return '.';
};
