var specialArray = function(nums) {
    const n = nums.length;
    const bucket = new Int32Array(n + 1);
    for (let i = 0; i < n; i++) {
        const v = nums[i] >= n ? n : nums[i];
        bucket[v]++;
    }
    let cnt = 0;
    for (let x = n; x >= 1; x--) {
        cnt += bucket[x];
        if (cnt === x) return x;
    }
    return -1;
};
