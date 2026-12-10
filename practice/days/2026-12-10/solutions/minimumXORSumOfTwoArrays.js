var minimumXORSum = function(nums1, nums2) {
    const n = nums1.length;
    const lim = 1 << n;
    const dp = new Float64Array(lim).fill(Infinity);
    const pop = new Uint8Array(lim);
    dp[0] = 0;
    for (let mask = 0; mask < lim - 1; mask++) {
        if (mask > 0) pop[mask] = pop[mask >> 1] + (mask & 1);
        const i = pop[mask];
        const cur = dp[mask];
        for (let j = 0; j < n; j++) {
            if ((mask & (1 << j)) === 0) {
                const nmask = mask | (1 << j);
                const cand = cur + (nums1[i] ^ nums2[j]);
                if (cand < dp[nmask]) dp[nmask] = cand;
            }
        }
    }
    return dp[lim - 1];
};
