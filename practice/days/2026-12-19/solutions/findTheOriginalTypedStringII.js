var possibleStringCount = function(word, k) {
    const MOD = 1000000007;
    const runs = [];
    for (let i = 0; i < word.length; ) {
        let j = i;
        while (j < word.length && word[j] === word[i]) j++;
        runs.push(j - i);
        i = j;
    }
    let total = 1;
    for (const r of runs) total = (total * r) % MOD;
    if (runs.length >= k) return total;
    let dp = new Int32Array(k);
    dp[0] = 1;
    for (const r of runs) {
        const pref = new Int32Array(k + 1);
        for (let i = 0; i < k; i++) pref[i + 1] = (pref[i] + dp[i]) % MOD;
        const ndp = new Int32Array(k);
        for (let i = 1; i < k; i++) {
            const l = Math.max(0, i - r);
            ndp[i] = (pref[i] - pref[l] + MOD) % MOD;
        }
        dp = ndp;
    }
    let bad = 0;
    for (let i = 0; i < k; i++) bad = (bad + dp[i]) % MOD;
    return (total - bad + MOD) % MOD;
};
