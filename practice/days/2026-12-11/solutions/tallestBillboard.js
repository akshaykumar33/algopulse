var tallestBillboard = function(rods) {
    let total = 0;
    for (let i = 0; i < rods.length; i++) total += rods[i];
    let dp = new Int32Array(total + 1).fill(-1);
    let nd = new Int32Array(total + 1).fill(-1);
    dp[0] = 0;
    let curMax = 0;
    for (let i = 0; i < rods.length; i++) {
        const x = rods[i];
        nd.set(dp.subarray(0, curMax + 1));
        nd.fill(-1, curMax + 1, curMax + x + 1);
        for (let d = 0; d <= curMax; d++) {
            const v = dp[d];
            if (v < 0) continue;
            if (v > nd[d + x]) nd[d + x] = v;
            const d2 = d >= x ? d - x : x - d;
            const v2 = v + (d < x ? d : x);
            if (v2 > nd[d2]) nd[d2] = v2;
        }
        curMax += x;
        const tmp = dp;
        dp = nd;
        nd = tmp;
    }
    return dp[0];
};
