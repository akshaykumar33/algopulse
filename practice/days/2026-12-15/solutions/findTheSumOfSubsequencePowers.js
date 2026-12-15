var sumOfPowers = function(nums, k) {
    const arr = nums.slice().sort((a, b) => a - b);
    const n = arr.length;
    const MOD = 1000000007;
    const MOD_BIG = 1000000007n;
    const rawDiffs = [];
    for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
            const d = arr[j] - arr[i];
            if (d > 0) rawDiffs.push(d);
        }
    }
    if (rawDiffs.length === 0) return 0;
    rawDiffs.sort((a, b) => a - b);
    const diffs = [rawDiffs[0]];
    for (let i = 1; i < rawDiffs.length; i++) {
        if (rawDiffs[i] !== rawDiffs[i - 1]) diffs.push(rawDiffs[i]);
    }
    let dp = new Int32Array(n);
    let ndp = new Int32Array(n);
    const countAtLeast = (d) => {
        dp.fill(1);
        for (let c = 2; c <= k; c++) {
            let pref = 0;
            let p = 0;
            for (let i = 0; i < n; i++) {
                while (p < i && arr[i] - arr[p] >= d) {
                    pref += dp[p];
                    if (pref >= MOD) pref -= MOD;
                    p++;
                }
                ndp[i] = pref;
            }
            const tmp = dp;
            dp = ndp;
            ndp = tmp;
        }
        let total = 0;
        for (let i = 0; i < n; i++) {
            total += dp[i];
            if (total >= MOD) total -= MOD;
        }
        return total;
    };
    let ans = 0n;
    let prevD = 0;
    for (let i = 0; i < diffs.length; i++) {
        const d = diffs[i];
        const cnt = countAtLeast(d);
        if (cnt === 0) break;
        ans = (ans + BigInt(d - prevD) * BigInt(cnt)) % MOD_BIG;
        prevD = d;
    }
    return Number(ans);
};
