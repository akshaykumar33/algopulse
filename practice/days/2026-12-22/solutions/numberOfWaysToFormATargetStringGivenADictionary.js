var numWays = function(words, target) {
    const MOD = 1000000007;
    const w = words[0].length;
    const t = target.length;
    if (t > w) return 0;

    const freq = new Int32Array(w * 26);
    for (let i = 0; i < words.length; i++) {
        const word = words[i];
        for (let k = 0; k < w; k++) {
            freq[k * 26 + word.charCodeAt(k) - 97]++;
        }
    }

    const tCodes = new Int32Array(t);
    for (let j = 0; j < t; j++) tCodes[j] = target.charCodeAt(j) - 97;

    const dp = new Float64Array(t + 1);
    dp[0] = 1;

    for (let k = 0; k < w; k++) {
        const base = k * 26;
        const limit = Math.min(t, k + 1);
        for (let j = limit; j >= 1; j--) {
            const cnt = freq[base + tCodes[j - 1]];
            if (cnt > 0 && dp[j - 1] > 0) {
                dp[j] = (dp[j] + dp[j - 1] * cnt) % MOD;
            }
        }
    }
    return dp[t];
};
