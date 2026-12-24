var maximumTripletValue = function(nums) {
    let ans = 0;
    let maxDiff = 0;
    let maxVal = 0;
    for (let i = 0; i < nums.length; i++) {
        const x = nums[i];
        const cur = maxDiff * x;
        if (cur > ans) ans = cur;
        const diff = maxVal - x;
        if (diff > maxDiff) maxDiff = diff;
        if (x > maxVal) maxVal = x;
    }
    return ans;
};
