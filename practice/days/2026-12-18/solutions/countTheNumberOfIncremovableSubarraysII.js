var incremovableSubarrayCount = function(nums) {
    const n = nums.length;
    let l = 0;
    while (l + 1 < n && nums[l] < nums[l + 1]) l++;
    if (l === n - 1) return (n * (n + 1)) / 2;
    let ans = l + 2;
    let r = n - 1;
    while (r > 0) {
        while (l >= 0 && nums[l] >= nums[r]) l--;
        ans += l + 2;
        if (nums[r - 1] >= nums[r]) break;
        r--;
    }
    return ans;
};
