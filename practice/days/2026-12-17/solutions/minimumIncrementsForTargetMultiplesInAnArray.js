var minimumIncrements = function(nums, target) {
    const m = target.length;
    const full = (1 << m) - 1;
    function gcd(a, b) {
        while (b !== 0) { const t = a % b; a = b; b = t; }
        return a;
    }
    const lcmArr = new Array(1 << m).fill(1);
    for (let mask = 1; mask <= full; mask++) {
        const lsb = mask & -mask;
        const bit = Math.clz32(lsb) ^ 31;
        const prev = lcmArr[mask ^ lsb];
        const t = target[bit];
        lcmArr[mask] = (prev / gcd(prev, t)) * t;
    }
    let dp = new Array(1 << m).fill(Infinity);
    dp[0] = 0;
    for (const x of nums) {
        const ndp = dp.slice();
        for (let sub = 1; sub <= full; sub++) {
            const L = lcmArr[sub];
            const rem = x % L;
            const cost = rem === 0 ? 0 : L - rem;
            for (let mask = 0; mask <= full; mask++) {
                if (dp[mask] + cost < ndp[mask | sub]) {
                    ndp[mask | sub] = dp[mask] + cost;
                }
            }
        }
        dp = ndp;
    }
    return dp[full];
};
