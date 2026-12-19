var countStableSubsequences = function(nums) {
    const MOD = 1000000007;
    let e1 = 0, e2 = 0, o1 = 0, o2 = 0;
    for (const x of nums) {
        if ((x & 1) === 0) {
            const ne1 = (e1 + o1 + o2 + 1) % MOD;
            const ne2 = (e2 + e1) % MOD;
            e1 = ne1;
            e2 = ne2;
        } else {
            const no1 = (o1 + e1 + e2 + 1) % MOD;
            const no2 = (o2 + o1) % MOD;
            o1 = no1;
            o2 = no2;
        }
    }
    return (e1 + e2 + o1 + o2) % MOD;
};
