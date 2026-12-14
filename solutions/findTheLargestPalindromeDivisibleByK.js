var largestPalindrome = function(n, k) {
    const m = (n + 1) >> 1;
    const p10 = new Int32Array(n);
    p10[0] = 1 % k;
    for (let i = 1; i < n; i++) p10[i] = (p10[i - 1] * 10) % k;
    const w = new Int32Array(m);
    for (let i = 0; i < m; i++) {
        const j = n - 1 - i;
        w[i] = i === j ? p10[i] : (p10[i] + p10[j]) % k;
    }
    const dp = new Uint8Array((m + 1) * k);
    const choice = new Int8Array(m * k);
    choice.fill(-1);
    dp[m * k] = 1;
    for (let i = m - 1; i >= 0; i--) {
        const minD = i === 0 ? 1 : 0;
        const wi = w[i];
        const base = i * k;
        const nxtBase = (i + 1) * k;
        for (let r = 0; r < k; r++) {
            for (let d = 9; d >= minD; d--) {
                const nr = (r + d * wi) % k;
                if (dp[nxtBase + nr]) {
                    dp[base + r] = 1;
                    choice[base + r] = d;
                    break;
                }
            }
        }
    }
    const res = new Array(n);
    let r = 0;
    for (let i = 0; i < m; i++) {
        const d = choice[i * k + r];
        const ch = String(d);
        res[i] = ch;
        res[n - 1 - i] = ch;
        r = (r + d * w[i]) % k;
    }
    return res.join('');
};
