var deleteString = function(s) {
    const n = s.length;
    const dp = new Int32Array(n);
    const z = new Int32Array(n);
    for (let i = n - 1; i >= 0; i--) {
        dp[i] = 1;
        const m = n - i;
        z[0] = 0;
        let l = 0;
        let r = 0;
        for (let k = 1; k < m; k++) {
            let zk = 0;
            if (k <= r) {
                zk = r - k + 1 < z[k - l] ? r - k + 1 : z[k - l];
            }
            while (k + zk < m && s.charCodeAt(i + zk) === s.charCodeAt(i + k + zk)) {
                zk++;
            }
            z[k] = zk;
            if (k + zk - 1 > r) {
                l = k;
                r = k + zk - 1;
            }
        }
        const half = m >> 1;
        for (let len = 1; len <= half; len++) {
            if (z[len] >= len && 1 + dp[i + len] > dp[i]) {
                dp[i] = 1 + dp[i + len];
            }
        }
    }
    return dp[0];
};
