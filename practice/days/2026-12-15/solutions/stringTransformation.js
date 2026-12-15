var numberOfWays = function(s, t, k) {
    const n = s.length;
    const str = t + '#' + s + s;
    const m = str.length;
    const z = new Int32Array(m);
    let l = 0;
    let r = 0;
    for (let i = 1; i < m; i++) {
        if (i <= r) {
            const kIdx = i - l;
            z[i] = r - i + 1 < z[kIdx] ? r - i + 1 : z[kIdx];
        }
        while (i + z[i] < m && str.charCodeAt(z[i]) === str.charCodeAt(i + z[i])) {
            z[i]++;
        }
        if (i + z[i] - 1 > r) {
            l = i;
            r = i + z[i] - 1;
        }
    }
    let c = 0;
    for (let i = n + 1; i <= 2 * n; i++) {
        if (z[i] >= n) c++;
    }
    if (c === 0) return 0;
    const MOD = 1000000007n;
    const modPow = (base, exp) => {
        let res = 1n;
        let b = base % MOD;
        let e = exp;
        while (e > 0n) {
            if (e & 1n) res = (res * b) % MOD;
            b = (b * b) % MOD;
            e >>= 1n;
        }
        return res;
    };
    const nBig = BigInt(n);
    const kBig = BigInt(k);
    const negOne = (kBig & 1n) === 0n ? 1n : MOD - 1n;
    const g = ((modPow(nBig - 1n, kBig) - negOne + MOD) % MOD) * modPow(nBig, MOD - 2n) % MOD;
    let ans = (BigInt(c) * g) % MOD;
    if (s === t) {
        ans = (ans + negOne) % MOD;
    }
    return Number(ans);
};
