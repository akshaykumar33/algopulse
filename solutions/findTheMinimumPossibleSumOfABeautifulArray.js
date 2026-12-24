var minimumPossibleSum = function(n, target) {
    const MOD = 1000000007n;
    const N = BigInt(n);
    const T = BigInt(target);
    const half = T / 2n;
    const m = N < half ? N : half;
    let ans = (m * (m + 1n)) / 2n;
    if (N > m) {
        const r = N - m;
        ans += r * T + (r * (r - 1n)) / 2n;
    }
    return Number(ans % MOD);
};
