var countValidSequences = function(n, k) {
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
    const nCr = (a, b) => {
        if (b < 0 || b > a) return 0n;
        const r = b < a - b ? b : a - b;
        let num = 1n;
        let den = 1n;
        for (let i = 0; i < r; i++) {
            num = (num * BigInt(a - i)) % MOD;
            den = (den * BigInt(i + 1)) % MOD;
        }
        return (num * modPow(den, MOD - 2n)) % MOD;
    };
    const total = nCr(n - 1, k - 1);
    let odd = 0n;
    if ((n - k) % 2 === 0) {
        const m = (n - k) / 2;
        odd = nCr(m + k - 1, k - 1);
    }
    return Number((total - odd + MOD) % MOD);
};
