var minOperations = function(nums, sum) {
    const INF = 1e9;
    const dp = new Int32Array(sum + 1);
    dp.fill(INF);
    dp[0] = 0;
    const vals = [];
    const costs = [];
    for (let i = 0; i < nums.length; i++) {
        const x = nums[i];
        vals.length = 0;
        costs.length = 0;
        let v = x;
        let c = 0;
        while (v <= sum) {
            vals.push(v);
            costs.push(c);
            v <<= 1;
            c++;
        }
        v = x >> 1;
        c = 1;
        while (v > 0) {
            if (v <= sum) {
                vals.push(v);
                costs.push(c);
            }
            v >>= 1;
            c++;
        }
        const m = vals.length;
        for (let s = sum; s >= 1; s--) {
            let best = dp[s];
            for (let j = 0; j < m; j++) {
                const w = vals[j];
                if (w <= s) {
                    const cand = dp[s - w] + costs[j];
                    if (cand < best) best = cand;
                }
            }
            dp[s] = best;
        }
    }
    return dp[sum] >= INF ? -1 : dp[sum];
};
