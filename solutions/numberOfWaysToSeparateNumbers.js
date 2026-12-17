var numberOfCombinations = function(num) {
    const n = num.length;
    if (num[0] === '0') return 0;
    const MOD = 1000000007;
    const lcp = Array.from({ length: n + 1 }, () => new Int32Array(n + 1));
    for (let i = n - 1; i >= 0; i--) {
        for (let j = n - 1; j >= 0; j--) {
            if (num[i] === num[j]) lcp[i][j] = lcp[i + 1][j + 1] + 1;
        }
    }
    function le(i, j, len) {
        const c = lcp[i][j];
        if (c >= len) return true;
        return num[i + c] < num[j + c];
    }
    const pref = Array.from({ length: n + 1 }, () => new Int32Array(n + 1));
    for (let len = 1; len <= n; len++) pref[0][len] = 1;
    for (let i = 1; i <= n; i++) {
        for (let len = 1; len <= i; len++) {
            const start = i - len;
            let ways = 0;
            if (num[start] !== '0') {
                if (start === 0) {
                    ways = 1;
                } else {
                    const maxPrev = Math.min(start, len - 1);
                    ways = pref[start][maxPrev];
                    if (start >= len && le(start - len, start, len)) {
                        ways = (ways + (pref[start][len] - pref[start][len - 1] + MOD) % MOD) % MOD;
                    }
                }
            }
            pref[i][len] = (pref[i][len - 1] + ways) % MOD;
        }
        for (let len = i + 1; len <= n; len++) pref[i][len] = pref[i][i];
    }
    return pref[n][n];
};
