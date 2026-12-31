var numIdenticalPairs = function(nums) {
    const cnt = new Int32Array(101);
    let ans = 0;
    for (let i = 0; i < nums.length; i++) {
        const v = nums[i];
        ans += cnt[v];
        cnt[v]++;
    }
    return ans;
};
