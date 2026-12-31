var getLengthOfOptimalCompression = function(s, k) {
    const n = s.length;
    const INF = 1e9;
    const dp = Array.from({ length: n + 1 }, () => new Int32Array(k + 1).fill(INF));
    dp[0][0] = 0;

    const rleLen = (c) => (c === 1 ? 1 : c < 10 ? 2 : c < 100 ? 3 : 4);

    for (let i = 1; i <= n; i++) {
        const ch = s.charCodeAt(i - 1);
        const maxDel = Math.min(k, i);
        for (let j = 0; j <= maxDel; j++) {
            if (j > 0 && dp[i - 1][j - 1] < dp[i][j]) {
                dp[i][j] = dp[i - 1][j - 1];
            }
            let same = 0;
            let del = 0;
            for (let l = i; l >= 1; l--) {
                if (s.charCodeAt(l - 1) === ch) {
                    same++;
                } else {
                    del++;
                    if (del > j) break;
                }
                const prev = dp[l - 1][j - del];
                if (prev !== INF) {
                    const cand = prev + rleLen(same);
                    if (cand < dp[i][j]) dp[i][j] = cand;
                }
            }
        }
    }

    let ans = INF;
    for (let j = 0; j <= k; j++) {
        if (dp[n][j] < ans) ans = dp[n][j];
    }
    return ans;
};
