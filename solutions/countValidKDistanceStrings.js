var countValidStrings = function(n, k) {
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
    return Number((modPow(26n, BigInt(k)) * modPow(25n, BigInt(n - k))) % MOD);
};
