var generateString = function(str1, str2) {
    const n = str1.length;
    const m = str2.length;
    const L = n + m - 1;
    const res = new Array(L).fill('');
    const fixed = new Uint8Array(L);
    for (let i = 0; i < n; i++) {
        if (str1[i] === 'T') {
            for (let j = 0; j < m; j++) {
                if (fixed[i + j] && res[i + j] !== str2[j]) return '';
                res[i + j] = str2[j];
                fixed[i + j] = 1;
            }
        }
    }
    for (let i = 0; i < L; i++) {
        if (!fixed[i]) res[i] = 'a';
    }
    for (let i = 0; i < n; i++) {
        if (str1[i] === 'F') {
            let match = true;
            for (let j = 0; j < m; j++) {
                if (res[i + j] !== str2[j]) {
                    match = false;
                    break;
                }
            }
            if (match) {
                let changed = false;
                for (let j = m - 1; j >= 0; j--) {
                    if (!fixed[i + j]) {
                        res[i + j] = str2[j] === 'a' ? 'b' : 'a';
                        changed = true;
                        break;
                    }
                }
                if (!changed) return '';
            }
        }
    }
    return res.join('');
};
