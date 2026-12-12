var longestPalindrome = function(word1, word2) {
    const n1 = word1.length;
    const s = word1 + word2;
    const n = s.length;
    let dp = new Int32Array(n);
    let ndp = new Int32Array(n);
    let ans = 0;
    for (let i = n - 1; i >= 0; i--) {
        ndp[i] = 1;
        const ci = s.charCodeAt(i);
        for (let j = i + 1; j < n; j++) {
            if (ci === s.charCodeAt(j)) {
                const val = j === i + 1 ? 2 : 2 + dp[j - 1];
                ndp[j] = val;
                if (i < n1 && j >= n1 && val > ans) {
                    ans = val;
                }
            } else {
                const a = dp[j];
                const b = ndp[j - 1];
                ndp[j] = a > b ? a : b;
            }
        }
        const tmp = dp;
        dp = ndp;
        ndp = tmp;
    }
    return ans;
};
