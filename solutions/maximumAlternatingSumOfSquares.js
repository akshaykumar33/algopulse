var maxAlternatingSum = function(nums) {
    const n = nums.length;
    const sq = new Float64Array(n);
    for (let i = 0; i < n; i++) {
        sq[i] = nums[i] * nums[i];
    }
    sq.sort();

    const negCount = n >> 1;
    let ans = 0;
    for (let i = 0; i < negCount; i++) {
        ans -= sq[i];
    }
    for (let i = negCount; i < n; i++) {
        ans += sq[i];
    }
    return ans;
};
