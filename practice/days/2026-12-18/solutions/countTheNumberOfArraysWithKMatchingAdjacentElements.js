var countGoodArrays = function(n, m, k) {
    const MOD = 1000000007n;
    const fact = new Array(n + 1).fill(1n);
    for (let i = 1; i <= n; i++) fact[i] = (fact[i - 1] * BigInt(i)) % MOD;
    function modPow(a, b) {
        let res = 1n;
        a %= MOD;
        while (b > 0n) {
            if (b & 1n) res = (res * a) % MOD;
            a = (a * a) % MOD;
            b >>= 1n;
        }
        return res;
    }
    const comb = (((fact[n - 1] * modPow(fact[k], MOD - 2n)) % MOD) * modPow(fact[n - 1 - k], MOD - 2n)) % MOD;
    const ans = (((comb * BigInt(m)) % MOD) * modPow(BigInt(m - 1), BigInt(n - 1 - k))) % MOD;
    return Number(ans);
};
