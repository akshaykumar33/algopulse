var minStartingIndex = function(s, pattern) {
    const n = s.length;
    const m = pattern.length;
    const zFunc = (str) => {
        const len = str.length;
        const z = new Int32Array(len);
        let l = 0;
        let r = 0;
        for (let i = 1; i < len; i++) {
            if (i < r) {
                const k = i - l;
                z[i] = z[k] < r - i ? z[k] : r - i;
            }
            while (i + z[i] < len && str.charCodeAt(z[i]) === str.charCodeAt(i + z[i])) {
                z[i]++;
            }
            if (i + z[i] > r) {
                l = i;
                r = i + z[i];
            }
        }
        return z;
    };
    const z1 = zFunc(pattern + '#' + s);
    let revP = '';
    for (let i = m - 1; i >= 0; i--) revP += pattern[i];
    let revS = '';
    for (let i = n - 1; i >= 0; i--) revS += s[i];
    const z2 = zFunc(revP + '#' + revS);
    const limit = n - m;
    for (let i = 0; i <= limit; i++) {
        const lcp = z1[m + 1 + i];
        const lcs = z2[m + 1 + n - m - i];
        if (lcp + lcs >= m - 1) return i;
    }
    return -1;
};
