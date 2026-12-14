var distinctSubseqII = function(s) {
    const MOD = 1000000007;
    const last = new Int32Array(26);
    let dp = 1;
    for (let i = 0; i < s.length; i++) {
        const c = s.charCodeAt(i) - 97;
        const prev = dp;
        dp = (dp * 2 - last[c]) % MOD;
        if (dp < 0) dp += MOD;
        last[c] = prev;
    }
    return (dp - 1 + MOD) % MOD;
};
