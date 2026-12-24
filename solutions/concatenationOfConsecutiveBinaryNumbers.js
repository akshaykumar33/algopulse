var concatenatedBinary = function(n) {
    const MOD = 1000000007;
    let ans = 0;
    let shift = 1;
    for (let i = 1; i <= n; i++) {
        if ((i & (i - 1)) === 0) {
            shift *= 2;
        }
        ans = (ans * shift + i) % MOD;
    }
    return ans;
};
