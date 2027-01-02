var sumOfFlooredPairs = function(nums) {
    const MOD = 1000000007;
    let maxVal = 0;
    for (let i = 0; i < nums.length; i++) {
        if (nums[i] > maxVal) maxVal = nums[i];
    }
    const freq = new Int32Array(maxVal + 1);
    for (let i = 0; i < nums.length; i++) {
        freq[nums[i]]++;
    }
    const pref = new Int32Array(maxVal + 1);
    for (let i = 1; i <= maxVal; i++) {
        pref[i] = pref[i - 1] + freq[i];
    }
    let ans = 0;
    for (let x = 1; x <= maxVal; x++) {
        const fx = freq[x];
        if (fx === 0) continue;
        for (let m = 1; m * x <= maxVal; m++) {
            const lo = m * x;
            let hi = lo + x - 1;
            if (hi > maxVal) hi = maxVal;
            const cnt = pref[hi] - pref[lo - 1];
            if (cnt > 0) {
                ans = (ans + ((fx * cnt) % MOD) * m) % MOD;
            }
        }
    }
    return ans;
};
