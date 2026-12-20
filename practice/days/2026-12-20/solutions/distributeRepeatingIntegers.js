var canDistribute = function(nums, quantity) {
    const freqMap = new Map();
    for (let i = 0; i < nums.length; i++) {
        const x = nums[i];
        freqMap.set(x, (freqMap.get(x) || 0) + 1);
    }
    const counts = Array.from(freqMap.values());
    counts.sort((a, b) => b - a);

    const m = quantity.length;
    if (counts.length > m) counts.length = m;

    const totalMasks = 1 << m;
    const subSum = new Int32Array(totalMasks);
    for (let mask = 1; mask < totalMasks; mask++) {
        const lsb = mask & -mask;
        const bit = 31 - Math.clz32(lsb);
        subSum[mask] = subSum[mask ^ lsb] + quantity[bit];
    }

    const dp = new Uint8Array(totalMasks);
    dp[0] = 1;

    for (let i = 0; i < counts.length; i++) {
        const c = counts[i];
        for (let mask = totalMasks - 1; mask > 0; mask--) {
            if (dp[mask]) continue;
            for (let sub = mask; sub > 0; sub = (sub - 1) & mask) {
                if (subSum[sub] <= c && dp[mask ^ sub]) {
                    dp[mask] = 1;
                    break;
                }
            }
        }
        if (dp[totalMasks - 1]) return true;
    }

    return dp[totalMasks - 1] === 1;
};
