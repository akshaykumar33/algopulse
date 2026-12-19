var minimumTime = function(s) {
    const n = s.length;
    let left = 0;
    let ans = n;
    for (let i = 0; i < n; i++) {
        if (s[i] === '1') left = Math.min(i + 1, left + 2);
        const cand = left + (n - 1 - i);
        if (cand < ans) ans = cand;
    }
    return ans;
};
