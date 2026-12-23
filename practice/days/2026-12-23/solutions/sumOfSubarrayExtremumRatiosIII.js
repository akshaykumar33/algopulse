var extremumRatioSum = function(nums) {
    const n = nums.length;
    let ans = 0;
    let run = 1;
    for (let i = 1; i < n; i++) {
        if (nums[i] === nums[i - 1]) {
            run++;
        } else {
            ans += (run * (run + 1)) / 2;
            run = 1;
        }
    }
    ans += (run * (run + 1)) / 2;
    return ans;
};
