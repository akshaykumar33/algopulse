var maxSubstringLength = function(s, k) {
    if (k === 0) return true;
    const n = s.length;
    const first = new Int32Array(26).fill(-1);
    const last = new Int32Array(26).fill(-1);
    for (let i = 0; i < n; i++) {
        const c = s.charCodeAt(i) - 97;
        if (first[c] === -1) first[c] = i;
        last[c] = i;
    }
    const intervals = [];
    for (let c = 0; c < 26; c++) {
        const l = first[c];
        if (l === -1) continue;
        let r = last[c];
        let ok = true;
        for (let p = l; p <= r; p++) {
            const ch = s.charCodeAt(p) - 97;
            if (first[ch] < l) {
                ok = false;
                break;
            }
            if (last[ch] > r) r = last[ch];
        }
        if (ok && !(l === 0 && r === n - 1)) {
            intervals.push([l, r]);
        }
    }
    intervals.sort((a, b) => a[1] - b[1]);
    let cnt = 0;
    let prev = -1;
    for (let i = 0; i < intervals.length; i++) {
        if (intervals[i][0] > prev) {
            cnt++;
            prev = intervals[i][1];
        }
    }
    return cnt >= k;
};
