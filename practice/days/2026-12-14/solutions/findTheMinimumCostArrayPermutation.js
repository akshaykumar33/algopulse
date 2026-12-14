var findPermutation = function(nums) {
    const n = nums.length;
    const full = (1 << n) - 1;
    const INF = 1e9;
    const dp = new Int32Array((1 << n) * n);
    dp.fill(INF);
    for (let last = 0; last < n; last++) {
        dp[full * n + last] = Math.abs(last - nums[0]);
    }
    for (let mask = full - 1; mask >= 1; mask--) {
        if ((mask & 1) === 0) continue;
        const base = mask * n;
        for (let last = 0; last < n; last++) {
            if ((mask & (1 << last)) === 0) continue;
            let best = INF;
            for (let nxt = 1; nxt < n; nxt++) {
                if ((mask & (1 << nxt)) !== 0) continue;
                const cost = Math.abs(last - nums[nxt]) + dp[(mask | (1 << nxt)) * n + nxt];
                if (cost < best) best = cost;
            }
            dp[base + last] = best;
        }
    }
    const ans = new Array(n);
    ans[0] = 0;
    let mask = 1;
    let last = 0;
    for (let step = 1; step < n; step++) {
        const target = dp[mask * n + last];
        for (let nxt = 1; nxt < n; nxt++) {
            if ((mask & (1 << nxt)) !== 0) continue;
            const nmask = mask | (1 << nxt);
            if (Math.abs(last - nums[nxt]) + dp[nmask * n + nxt] === target) {
                ans[step] = nxt;
                mask = nmask;
                last = nxt;
                break;
            }
        }
    }
    return ans;
};
