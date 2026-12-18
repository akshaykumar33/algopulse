var lexicographicallySmallestString = function(s) {
    const n = s.length;
    const can = Array.from({ length: n }, () => new Uint8Array(n));
    function adj(a, b) {
        const d = Math.abs(a.charCodeAt(0) - b.charCodeAt(0));
        return d === 1 || d === 25;
    }
    for (let len = 2; len <= n; len += 2) {
        for (let l = 0; l + len - 1 < n; l++) {
            const r = l + len - 1;
            if (adj(s[l], s[r]) && (len === 2 || can[l + 1][r - 1])) {
                can[l][r] = 1;
                continue;
            }
            for (let m = l + 1; m < r; m += 2) {
                if (can[l][m] && can[m + 1][r]) {
                    can[l][r] = 1;
                    break;
                }
            }
        }
    }
    const dp = new Array(n + 1).fill('');
    for (let i = n - 1; i >= 0; i--) {
        let best = s[i] + dp[i + 1];
        for (let j = i + 1; j < n; j += 2) {
            if (can[i][j] && dp[j + 1] < best) best = dp[j + 1];
        }
        dp[i] = best;
    }
    return dp[0];
};
