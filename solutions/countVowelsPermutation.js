var countVowelPermutation = function(n) {
    const MOD = 1000000007;
    let a = 1;
    let e = 1;
    let i = 1;
    let o = 1;
    let u = 1;
    for (let step = 1; step < n; step++) {
        const na = (e + i + u) % MOD;
        const ne = (a + i) % MOD;
        const ni = (e + o) % MOD;
        const no = i;
        const nu = (i + o) % MOD;
        a = na;
        e = ne;
        i = ni;
        o = no;
        u = nu;
    }
    return (a + e + i + o + u) % MOD;
};
