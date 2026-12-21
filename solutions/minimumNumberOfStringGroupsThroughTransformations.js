var minimumGroups = function(words) {
    const minRot = (s) => {
        const n = s.length;
        if (n <= 1) return s;
        const t = s + s;
        const f = new Int32Array(2 * n);
        f.fill(-1);
        let k = 0;
        for (let j = 1; j < 2 * n; j++) {
            const ch = t.charCodeAt(j);
            let i = f[j - k - 1];
            while (i !== -1 && ch !== t.charCodeAt(k + i + 1)) {
                if (ch < t.charCodeAt(k + i + 1)) k = j - i - 1;
                i = f[i];
            }
            if (ch !== t.charCodeAt(k + i + 1)) {
                if (ch < t.charCodeAt(k)) k = j;
                f[j - k] = -1;
            } else {
                f[j - k] = i + 1;
            }
        }
        return t.slice(k, k + n);
    };

    const groups = new Set();
    for (let w = 0; w < words.length; w++) {
        const s = words[w];
        const even = [];
        const odd = [];
        for (let i = 0; i < s.length; i++) {
            if ((i & 1) === 0) even.push(s[i]);
            else odd.push(s[i]);
        }
        const key = minRot(even.join('')) + '|' + minRot(odd.join(''));
        groups.add(key);
    }
    return groups.size;
};
