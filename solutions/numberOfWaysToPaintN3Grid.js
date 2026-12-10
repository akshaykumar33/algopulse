var numOfWays = function(n) {
    const MOD = 1000000007;
    let aba = 6;
    let abc = 6;
    for (let i = 2; i <= n; i++) {
        const nAba = (3 * aba + 2 * abc) % MOD;
        const nAbc = (2 * aba + 2 * abc) % MOD;
        aba = nAba;
        abc = nAbc;
    }
    return (aba + abc) % MOD;
};
