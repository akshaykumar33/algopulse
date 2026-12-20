var countKConstraintSubstrings = function(s, k, queries) {
    const n = s.length;
    const left = new Int32Array(n);
    const pref = new Float64Array(n + 1);
    let c0 = 0;
    let c1 = 0;
    let l = 0;

    for (let r = 0; r < n; r++) {
        if (s.charCodeAt(r) === 48) c0++;
        else c1++;
        while (c0 > k && c1 > k) {
            if (s.charCodeAt(l) === 48) c0--;
            else c1--;
            l++;
        }
        left[r] = l;
        pref[r + 1] = pref[r] + (r - l + 1);
    }

    const q = queries.length;
    const ans = new Array(q);
    for (let i = 0; i < q; i++) {
        const ql = queries[i][0];
        const qr = queries[i][1];
        let lo = ql;
        let hi = qr + 1;
        while (lo < hi) {
            const mid = (lo + hi) >> 1;
            if (left[mid] < ql) lo = mid + 1;
            else hi = mid;
        }
        const len = lo - ql;
        ans[i] = (len * (len + 1)) / 2 + (pref[qr + 1] - pref[lo]);
    }
    return ans;
};
