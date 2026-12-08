var almostPalindromic = function(s) {
    const n = s.length;
    let ans = 2;
    function expandSkip(l, r) {
        while (l >= 0 && r < n && s[l] === s[r]) {
            l--;
            r++;
        }
        return r - l - 1;
    }
    for (let c = 0; c < n; c++) {
        for (let off = 0; off < 2; off++) {
            let l = c;
            let r = c + off;
            if (r >= n) continue;
            while (l >= 0 && r < n && s[l] === s[r]) {
                l--;
                r++;
            }
            const baseLen = r - l - 1;
            if (l < 0 && r >= n) {
                if (baseLen > ans) ans = baseLen;
            } else if (l < 0 || r >= n) {
                if (baseLen + 1 > ans) ans = baseLen + 1;
            } else {
                const a1 = expandSkip(l - 1, r);
                const a2 = expandSkip(l, r + 1);
                if (a1 > ans) ans = a1;
                if (a2 > ans) ans = a2;
            }
        }
    }
    return ans;
};
