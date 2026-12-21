var makeArrayIncreasing = function(arr1, arr2) {
    arr2.sort((a, b) => a - b);
    const b = [];
    for (let i = 0; i < arr2.length; i++) {
        if (i === 0 || arr2[i] !== arr2[i - 1]) b.push(arr2[i]);
    }
    const n = arr1.length;
    const m = b.length;
    const INF = 1e9;
    let dp = new Int32Array(m);
    let next = new Int32Array(m);
    dp.fill(1);
    let keepVal = arr1[0];
    let keepOps = 0;

    for (let i = 1; i < n; i++) {
        const cur = arr1[i];
        let newKeepOps = keepVal < cur ? keepOps : INF;
        let prefMin = INF;
        for (let j = 0; j < m; j++) {
            const val = b[j];
            if (val < cur && dp[j] < newKeepOps) newKeepOps = dp[j];
            let best = prefMin < INF ? prefMin + 1 : INF;
            if (keepVal < val && keepOps + 1 < best) best = keepOps + 1;
            next[j] = best;
            if (dp[j] < prefMin) prefMin = dp[j];
        }
        const tmp = dp;
        dp = next;
        next = tmp;
        keepVal = cur;
        keepOps = newKeepOps;
    }

    let ans = keepOps;
    for (let j = 0; j < m; j++) {
        if (dp[j] < ans) ans = dp[j];
    }
    return ans >= INF ? -1 : ans;
};
