var perfectPairs = function(nums) {
    const n = nums.length;
    const arr = new Float64Array(n);
    for (let i = 0; i < n; i++) {
        arr[i] = nums[i] < 0 ? -nums[i] : nums[i];
    }
    arr.sort((a, b) => a - b);
    let ans = 0;
    let l = 0;
    for (let r = 0; r < n; r++) {
        while (l < r && arr[r] > 2 * arr[l]) {
            l++;
        }
        ans += r - l;
    }
    return ans;
};
