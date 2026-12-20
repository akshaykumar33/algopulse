var minimumScore = function(s, t) {
    const n = s.length;
    const m = t.length;
    const suf = new Int32Array(m + 1);
    suf[m] = n;
    let j = n - 1;
    for (let i = m - 1; i >= 0; i--) {
        const ch = t.charCodeAt(i);
        while (j >= 0 && s.charCodeAt(j) !== ch) j--;
        suf[i] = j;
        if (j >= 0) j--;
    }

    let right = 0;
    while (right < m && suf[right] < 0) right++;
    let ans = right;
    if (ans === 0) return 0;

    let p = 0;
    for (let i = 0; i < m; i++) {
        const ch = t.charCodeAt(i);
        while (p < n && s.charCodeAt(p) !== ch) p++;
        if (p === n) break;
        if (right <= i) right = i + 1;
        while (right < m && suf[right] <= p) right++;
        const cand = right - i - 1;
        if (cand < ans) ans = cand;
        if (ans === 0) return 0;
        p++;
    }
    return ans;
};
