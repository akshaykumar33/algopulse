var minCost = function(nums, cost) {
    const n = nums.length;
    const idx = new Int32Array(n);
    let totalCost = 0;
    for (let i = 0; i < n; i++) {
        idx[i] = i;
        totalCost += cost[i];
    }
    idx.sort((a, b) => nums[a] - nums[b]);
    const half = totalCost / 2;
    let pref = 0;
    let target = nums[idx[0]];
    for (let i = 0; i < n; i++) {
        pref += cost[idx[i]];
        if (pref >= half) {
            target = nums[idx[i]];
            break;
        }
    }
    let ans = 0;
    for (let i = 0; i < n; i++) {
        ans += Math.abs(nums[i] - target) * cost[i];
    }
    return ans;
};
