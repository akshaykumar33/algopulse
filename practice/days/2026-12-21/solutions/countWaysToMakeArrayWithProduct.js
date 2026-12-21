var waysToFillArray = function(queries) {
    const MOD = 1000000007;
    const MAXK = 10000;
    const MAXN = 10015;

    const mulMod = (a, b) => {
        const ah = a >>> 16;
        const al = a & 65535;
        return (((ah * b) % MOD) * 65536 + al * b) % MOD;
    };

    const spf = new Int32Array(MAXK + 1);
    for (let i = 2; i <= MAXK; i++) {
        if (spf[i] === 0) {
            spf[i] = i;
            if (i * i <= MAXK) {
                for (let j = i * i; j <= MAXK; j += i) {
                    if (spf[j] === 0) spf[j] = i;
                }
            }
        }
    }

    const fact = new Uint32Array(MAXN + 1);
    const invFact = new Uint32Array(MAXN + 1);
    fact[0] = 1;
    for (let i = 1; i <= MAXN; i++) fact[i] = mulMod(fact[i - 1], i);

    let b = fact[MAXN];
    let e = MOD - 2;
    let r = 1;
    while (e > 0) {
        if (e & 1) r = mulMod(r, b);
        b = mulMod(b, b);
        e >>>= 1;
    }
    invFact[MAXN] = r;
    for (let i = MAXN; i >= 1; i--) invFact[i - 1] = mulMod(invFact[i], i);

    const nCr = (n, c) => mulMod(mulMod(fact[n], invFact[c]), invFact[n - c]);

    const ans = new Array(queries.length);
    for (let i = 0; i < queries.length; i++) {
        const n = queries[i][0];
        let k = queries[i][1];
        let ways = 1;
        while (k > 1) {
            const p = spf[k];
            let cnt = 0;
            while (k % p === 0) {
                k = (k / p) | 0;
                cnt++;
            }
            ways = mulMod(ways, nCr(n + cnt - 1, cnt));
        }
        ans[i] = ways;
    }
    return ans;
};
