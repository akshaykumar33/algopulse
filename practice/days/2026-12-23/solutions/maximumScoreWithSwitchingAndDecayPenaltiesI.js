var maxScore = function(events, transitionCost, decay) {
    const n = events.length;
    const NEG = -1e15;
    let dp0 = new Float64Array(n + 1);
    let dp1 = new Float64Array(n + 1);
    let dp2 = new Float64Array(n + 1);
    let ndp0 = new Float64Array(n + 1);
    let ndp1 = new Float64Array(n + 1);
    let ndp2 = new Float64Array(n + 1);
    dp0.fill(NEG);
    dp1.fill(NEG);
    dp2.fill(NEG);
    dp0[1] = events[0][0];
    dp1[1] = events[0][1];
    dp2[1] = events[0][2];
    const d0 = decay[0];
    const d1 = decay[1];
    const d2 = decay[2];
    const dp = [dp0, dp1, dp2];
    const ndp = [ndp0, ndp1, ndp2];
    const ds = [d0, d1, d2];
    for (let i = 1; i < n; i++) {
        const best = [NEG, NEG, NEG];
        for (let s = 0; s < 3; s++) {
            const arr = dp[s];
            let m = NEG;
            for (let k = 1; k <= i; k++) {
                if (arr[k] > m) m = arr[k];
            }
            best[s] = m;
        }
        const ev = events[i];
        for (let s = 0; s < 3; s++) {
            const prevArr = dp[s];
            const curArr = ndp[s];
            const dec = ds[s];
            let sw = NEG;
            for (let p = 0; p < 3; p++) {
                if (p !== s) {
                    const cand = best[p] - transitionCost[p][s];
                    if (cand > sw) sw = cand;
                }
            }
            curArr[1] = sw + ev[s];
            for (let k = 2; k <= i + 1; k++) {
                curArr[k] = prevArr[k - 1] - dec * (k - 1) + ev[s];
            }
        }
        for (let s = 0; s < 3; s++) {
            const tmp = dp[s];
            dp[s] = ndp[s];
            ndp[s] = tmp;
        }
    }
    let ans = NEG;
    for (let s = 0; s < 3; s++) {
        const arr = dp[s];
        for (let k = 1; k <= n; k++) {
            if (arr[k] > ans) ans = arr[k];
        }
    }
    return ans;
};
