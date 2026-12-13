var checkRecord = function(n) {
    const MOD = 1000000007;
    let a0l0 = 1;
    let a0l1 = 0;
    let a0l2 = 0;
    let a1l0 = 0;
    let a1l1 = 0;
    let a1l2 = 0;
    for (let i = 0; i < n; i++) {
        const na0l0 = (a0l0 + a0l1 + a0l2) % MOD;
        const na0l1 = a0l0;
        const na0l2 = a0l1;
        const na1l0 = (a1l0 + a1l1 + a1l2 + na0l0) % MOD;
        const na1l1 = a1l0;
        const na1l2 = a1l1;
        a0l0 = na0l0;
        a0l1 = na0l1;
        a0l2 = na0l2;
        a1l0 = na1l0;
        a1l1 = na1l1;
        a1l2 = na1l2;
    }
    return (a0l0 + a0l1 + a0l2 + a1l0 + a1l1 + a1l2) % MOD;
};
