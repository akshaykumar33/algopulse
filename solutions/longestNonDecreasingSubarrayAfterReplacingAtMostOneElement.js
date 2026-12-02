var longestSubarray = function(nums) {
    const n = nums.length;
    if (n <= 2) return n;

    const left = new Int32Array(n);
    const right = new Int32Array(n);
    left[0] = 1;
    for (let i = 1; i < n; i++) {
        left[i] = nums[i] >= nums[i - 1] ? left[i - 1] + 1 : 1;
    }

    right[n - 1] = 1;
    for (let i = n - 2; i >= 0; i--) {
        right[i] = nums[i] <= nums[i + 1] ? right[i + 1] + 1 : 1;
    }

    let ans = 1;
    for (let i = 0; i < n; i++) {
        if (left[i] > ans) ans = left[i];
        if (i > 0 && left[i - 1] + 1 > ans) ans = left[i - 1] + 1;
        if (i + 1 < n && right[i + 1] + 1 > ans) ans = right[i + 1] + 1;
        if (i > 0 && i + 1 < n && nums[i - 1] <= nums[i + 1]) {
            const merged = left[i - 1] + 1 + right[i + 1];
            if (merged > ans) ans = merged;
        }
    }

    return ans;
};
