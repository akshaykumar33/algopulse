var orderlyQueue = function(s, k) {
    if (k >= 2) {
        return s.split('').sort().join('');
    }
    const n = s.length;
    if (n <= 1) return s;
    const t = s + s;
    const f = new Int32Array(2 * n);
    f.fill(-1);
    let p = 0;
    for (let j = 1; j < 2 * n; j++) {
        const ch = t.charCodeAt(j);
        let i = f[j - p - 1];
        while (i !== -1 && ch !== t.charCodeAt(p + i + 1)) {
            if (ch < t.charCodeAt(p + i + 1)) p = j - i - 1;
            i = f[i];
        }
        if (ch !== t.charCodeAt(p + i + 1)) {
            if (ch < t.charCodeAt(p)) p = j;
            f[j - p] = -1;
        } else {
            f[j - p] = i + 1;
        }
    }
    return t.slice(p, p + n);
};
