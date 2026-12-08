var maxDistinctElements = function(nums, k) {
    nums.sort((a, b) => a - b);
    let cur = -Infinity;
    let ans = 0;
    for (let i = 0; i < nums.length; i++) {
        const v = nums[i];
        const pick = Math.max(cur + 1, v - k);
        if (pick <= v + k) {
            cur = pick;
            ans++;
        }
    }
    return ans;
};
