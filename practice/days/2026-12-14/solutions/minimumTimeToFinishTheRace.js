var minimumFinishTime = function(tires, changeTime, numLaps) {
    const INF = 1e15;
    const maxK = 20;
    const best = new Float64Array(maxK + 1);
    best.fill(INF);
    let maxLen = 1;
    for (let i = 0; i < tires.length; i++) {
        const f = tires[i][0];
        const r = tires[i][1];
        let lap = f;
        let tot = f;
        const cap = changeTime + f;
        for (let x = 1; x <= numLaps && x <= maxK; x++) {
            if (tot < best[x]) best[x] = tot;
            if (x > maxLen) maxLen = x;
            lap *= r;
            if (lap >= cap) break;
            tot += lap;
        }
    }
    const dp = new Float64Array(numLaps + 1);
    dp.fill(INF);
    dp[0] = -changeTime;
    for (let i = 1; i <= numLaps; i++) {
        const lim = i < maxLen ? i : maxLen;
        let cur = INF;
        for (let j = 1; j <= lim; j++) {
            const cand = dp[i - j] + changeTime + best[j];
            if (cand < cur) cur = cand;
        }
        dp[i] = cur;
    }
    return dp[numLaps];
};
