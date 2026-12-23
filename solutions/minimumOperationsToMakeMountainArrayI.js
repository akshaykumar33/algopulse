var minOperations = function(nums) {
    const n = nums.length;
    if (n < 3) return -1;
    let maxVal = 0;
    for (let i = 0; i < n; i++) {
        if (nums[i] > maxVal) maxVal = nums[i];
    }
    const H = maxVal + n;
    const INF = 1e9;
    const dpL = new Array(n - 1);
    dpL[0] = new Int32Array(H + 1);
    dpL[0][0] = INF;
    for (let h = 1; h <= H; h++) {
        dpL[0][h] = Math.abs(h - nums[0]);
    }
    for (let i = 1; i < n - 1; i++) {
        const prev = dpL[i - 1];
        const cur = new Int32Array(H + 1);
        let best = INF;
        const v = nums[i];
        cur[0] = INF;
        for (let h = 1; h <= H; h++) {
            if (best < INF) {
                cur[h] = best + Math.abs(h - v);
            } else {
                cur[h] = INF;
            }
            if (prev[h] < best) best = prev[h];
        }
        dpL[i] = cur;
    }
    let ans = INF;
    let nextR = new Int32Array(H + 1);
    nextR[0] = INF;
    for (let h = 1; h <= H; h++) {
        nextR[h] = Math.abs(h - nums[n - 1]);
    }
    const curR = new Int32Array(H + 1);
    for (let i = n - 2; i >= 1; i--) {
        let best = INF;
        const v = nums[i];
        const leftArr = dpL[i];
        curR[0] = INF;
        for (let h = 1; h <= H; h++) {
            const cost = Math.abs(h - v);
            if (best < INF) {
                const rVal = best + cost;
                curR[h] = rVal;
                const lVal = leftArr[h];
                if (lVal < INF) {
                    const tot = lVal + rVal - cost;
                    if (tot < ans) ans = tot;
                }
            } else {
                curR[h] = INF;
            }
            if (nextR[h] < best) best = nextR[h];
        }
        nextR.set(curR);
    }
    return ans < INF ? ans : -1;
};
