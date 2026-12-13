var minimumTime = function(nums1, nums2, x) {
    const n = nums1.length;
    let sum1 = 0;
    let sum2 = 0;
    const pairs = new Array(n);
    for (let i = 0; i < n; i++) {
        sum1 += nums1[i];
        sum2 += nums2[i];
        pairs[i] = [nums2[i], nums1[i]];
    }
    if (sum1 <= x) return 0;
    pairs.sort((a, b) => a[0] - b[0]);
    const dp = new Float64Array(n + 1);
    for (let i = 0; i < n; i++) {
        const b = pairs[i][0];
        const a = pairs[i][1];
        for (let j = i + 1; j >= 1; j--) {
            const cand = dp[j - 1] + a + j * b;
            if (cand > dp[j]) dp[j] = cand;
        }
    }
    for (let t = 0; t <= n; t++) {
        if (sum1 + t * sum2 - dp[t] <= x) return t;
    }
    return -1;
};
