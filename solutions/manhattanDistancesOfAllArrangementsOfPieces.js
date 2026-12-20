var distanceSum = function(m, n, k) {
    const MOD = 1000000007n;

    function modPow(base, exp) {
        let res = 1n;
        base %= MOD;
        while (exp > 0n) {
            if (exp & 1n) res = (res * base) % MOD;
            base = (base * base) % MOD;
            exp >>= 1n;
        }
        return res;
    }

    function nCr(a, b) {
        if (b < 0 || b > a) return 0n;
        if (b > a - b) b = a - b;
        let num = 1n;
        let den = 1n;
        for (let i = 1; i <= b; i++) {
            num = (num * BigInt(a - i + 1)) % MOD;
            den = (den * BigInt(i)) % MOD;
        }
        return (num * modPow(den, MOD - 2n)) % MOD;
    }

    const bm = BigInt(m);
    const bn = BigInt(n);
    const rowTri = (bm * (bm - 1n) * (bm + 1n) / 6n) % MOD;
    const colTri = (bn * (bn - 1n) * (bn + 1n) / 6n) % MOD;
    const rowSum = (rowTri * bn % MOD) * bn % MOD;
    const colSum = (colTri * bm % MOD) * bm % MOD;
    const pairSum = (rowSum + colSum) % MOD;
    const ways = nCr(m * n - 2, k - 2);
    return Number((pairSum * ways) % MOD);
};
