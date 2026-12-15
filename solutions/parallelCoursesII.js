var minNumberOfSemesters = function(n, relations, k) {
    const pre = new Int32Array(n);
    for (let i = 0; i < relations.length; i++) {
        pre[relations[i][1] - 1] |= 1 << (relations[i][0] - 1);
    }
    const full = 1 << n;
    const popcnt = new Uint8Array(full);
    for (let i = 1; i < full; i++) {
        popcnt[i] = popcnt[i >> 1] + (i & 1);
    }
    const dp = new Uint8Array(full);
    dp.fill(255);
    dp[0] = 0;
    const bits = new Int32Array(n);
    for (let mask = 0; mask < full - 1; mask++) {
        const curCost = dp[mask];
        if (curCost === 255) continue;
        let avail = 0;
        for (let i = 0; i < n; i++) {
            if ((mask & (1 << i)) === 0 && (pre[i] & mask) === pre[i]) {
                avail |= 1 << i;
            }
        }
        const nxtCost = curCost + 1;
        if (popcnt[avail] <= k) {
            const nm = mask | avail;
            if (nxtCost < dp[nm]) dp[nm] = nxtCost;
        } else {
            let m = 0;
            for (let i = 0; i < n; i++) {
                if (avail & (1 << i)) bits[m++] = 1 << i;
            }
            const dfs = (idx, left, chosen) => {
                if (left === 0) {
                    const nm = mask | chosen;
                    if (nxtCost < dp[nm]) dp[nm] = nxtCost;
                    return;
                }
                for (let i = idx; i <= m - left; i++) {
                    dfs(i + 1, left - 1, chosen | bits[i]);
                }
            };
            dfs(0, k, 0);
        }
    }
    return dp[full - 1];
};
