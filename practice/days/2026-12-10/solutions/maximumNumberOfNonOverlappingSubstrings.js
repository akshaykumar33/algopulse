var maxNumOfSubstrings = function(s) {
    const n = s.length;
    const first = new Int32Array(26).fill(n);
    const last = new Int32Array(26).fill(-1);
    for (let i = 0; i < n; i++) {
        const c = s.charCodeAt(i) - 97;
        if (i < first[c]) first[c] = i;
        if (i > last[c]) last[c] = i;
    }
    const intervals = [];
    for (let c = 0; c < 26; c++) {
        if (last[c] === -1) continue;
        let l = first[c];
        let r = last[c];
        let valid = true;
        for (let i = l; i <= r; i++) {
            const ch = s.charCodeAt(i) - 97;
            if (first[ch] < l) {
                valid = false;
                break;
            }
            if (last[ch] > r) r = last[ch];
        }
        if (valid) intervals.push([l, r]);
    }
    intervals.sort((a, b) => a[1] - b[1] || b[0] - a[0]);
    const res = [];
    let prevEnd = -1;
    for (let i = 0; i < intervals.length; i++) {
        const l = intervals[i][0];
        const r = intervals[i][1];
        if (l > prevEnd) {
            res.push(s.slice(l, r + 1));
            prevEnd = r;
        }
    }
    return res;
};
