var stoneGameV = function(stoneValue) {
    const n = stoneValue.length;
    if (n <= 1) return 0;
    const pref = new Float64Array(n + 1);
    for (let i = 0; i < n; i++) pref[i + 1] = pref[i] + stoneValue[i];

    const dp = new Float64Array(n * n);
    const leftMax = new Float64Array(n * n);
    const rightMax = new Float64Array(n * n);

    for (let l = n - 1; l >= 0; l--) {
        leftMax[l * n + l] = stoneValue[l];
        rightMax[l * n + l] = stoneValue[l];
        let mid = l - 1;
        for (let r = l + 1; r < n; r++) {
            const total = pref[r + 1] - pref[l];
            while (mid + 1 < r && 2 * (pref[mid + 2] - pref[l]) <= total) {
                mid++;
            }
            let best = 0;
            if (mid >= l) {
                best = leftMax[l * n + mid];
            }
            if (mid >= l && 2 * (pref[mid + 1] - pref[l]) === total) {
                const cand = rightMax[(mid + 1) * n + r];
                if (cand > best) best = cand;
            } else if (mid + 2 <= r) {
                const cand = rightMax[(mid + 2) * n + r];
                if (cand > best) best = cand;
            }
            dp[l * n + r] = best;
            const val = total + best;
            const prevL = leftMax[l * n + r - 1];
            leftMax[l * n + r] = val > prevL ? val : prevL;
            const prevR = rightMax[(l + 1) * n + r];
            rightMax[l * n + r] = val > prevR ? val : prevR;
        }
    }

    return dp[n - 1];
};
