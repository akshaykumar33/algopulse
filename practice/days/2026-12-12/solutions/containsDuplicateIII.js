var containsNearbyAlmostDuplicate = function(nums, indexDiff, valueDiff) {
    const w = valueDiff + 1;
    const buckets = new Map();
    for (let i = 0; i < nums.length; i++) {
        const x = nums[i];
        const b = Math.floor(x / w);
        if (buckets.has(b)) return true;
        if (buckets.has(b - 1) && x - buckets.get(b - 1) <= valueDiff) return true;
        if (buckets.has(b + 1) && buckets.get(b + 1) - x <= valueDiff) return true;
        buckets.set(b, x);
        if (i >= indexDiff) {
            buckets.delete(Math.floor(nums[i - indexDiff] / w));
        }
    }
    return false;
};
