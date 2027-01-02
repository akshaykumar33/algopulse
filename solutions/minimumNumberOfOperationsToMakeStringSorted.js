var makeStringSorted = function(s) {
    const MOD = 1000000007n;
    const n = s.length;
    function modPow(base, exp) {
        let res = 1n;
        let b = base % MOD;
        let e = exp;
        while (e > 0n) {
            if (e & 1n) res = (res * b) % MOD;
            b = (b * b) % MOD;
            e >>= 1n;
        }
        return res;
    }
    const fact = new Array(n + 1);
    const invFact = new Array(n + 1);
    fact[0] = 1n;
    for (let i = 1; i <= n; i++) {
        fact[i] = (fact[i - 1] * BigInt(i)) % MOD;
    }
    invFact[n] = modPow(fact[n], MOD - 2n);
    for (let i = n; i >= 1; i--) {
        invFact[i - 1] = (invFact[i] * BigInt(i)) % MOD;
    }
    const inv = new Array(n + 1);
    inv[0] = 1n;
    for (let i = 1; i <= n; i++) {
        inv[i] = (invFact[i] * fact[i - 1]) % MOD;
    }
    const cnt = new Int32Array(26);
    let invDenom = 1n;
    let ans = 0n;
    for (let i = n - 1; i >= 0; i--) {
        const ch = s.charCodeAt(i) - 97;
        cnt[ch]++;
        invDenom = (invDenom * inv[cnt[ch]]) % MOD;
        let smaller = 0;
        for (let c = 0; c < ch; c++) {
            smaller += cnt[c];
        }
        if (smaller > 0) {
            const add = (BigInt(smaller) * fact[n - 1 - i] % MOD) * invDenom % MOD;
            ans = (ans + add) % MOD;
        }
    }
    return Number(ans);
};
