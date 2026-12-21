var makeStringGood = function(s) {
    const cnt = new Int32Array(26);
    for (let i = 0; i < s.length; i++) {
        cnt[s.charCodeAt(i) - 97]++;
    }
    let maxC = 0;
    for (let i = 0; i < 26; i++) {
        if (cnt[i] > maxC) maxC = cnt[i];
    }
    let ans = s.length;
    for (let t = 1; t <= maxC; t++) {
        let dp0 = cnt[0];
        let dp1 = Math.abs(cnt[0] - t);
        for (let i = 1; i < 26; i++) {
            const c = cnt[i];
            const prev = cnt[i - 1];
            const base = dp0 < dp1 ? dp0 : dp1;
            const n0 = base + c;
            let n1;
            if (c >= t) {
                n1 = base + (c - t);
            } else {
                const need = t - c;
                const avail0 = prev;
                const avail1 = prev > t ? prev - t : 0;
                const c0 = dp0 + (need > avail0 ? need - avail0 : 0);
                const c1 = dp1 + (need > avail1 ? need - avail1 : 0);
                n1 = c0 < c1 ? c0 : c1;
            }
            dp0 = n0;
            dp1 = n1;
        }
        const best = dp0 < dp1 ? dp0 : dp1;
        if (best < ans) ans = best;
    }
    return ans;
};
