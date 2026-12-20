var minimumTimeToInitialState = function(word, k) {
    const n = word.length;
    const z = new Int32Array(n);
    let l = 0;
    let r = 0;
    for (let i = 1; i < n; i++) {
        if (i < r) {
            const rem = r - i;
            z[i] = z[i - l] < rem ? z[i - l] : rem;
        }
        while (i + z[i] < n && word.charCodeAt(z[i]) === word.charCodeAt(i + z[i])) {
            z[i]++;
        }
        if (i + z[i] > r) {
            l = i;
            r = i + z[i];
        }
    }
    for (let t = 1; t * k < n; t++) {
        const idx = t * k;
        if (z[idx] >= n - idx) return t;
    }
    return Math.ceil(n / k);
};
