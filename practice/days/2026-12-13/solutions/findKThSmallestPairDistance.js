var smallestDistancePair = function(nums, k) {
    nums.sort((a, b) => a - b);
    const n = nums.length;
    let lo = 0;
    let hi = nums[n - 1] - nums[0];
    while (lo < hi) {
        const mid = (lo + hi) >> 1;
        let cnt = 0;
        let left = 0;
        for (let right = 0; right < n; right++) {
            while (nums[right] - nums[left] > mid) {
                left++;
            }
            cnt += right - left;
        }
        if (cnt >= k) {
            hi = mid;
        } else {
            lo = mid + 1;
        }
    }
    return lo;
};
