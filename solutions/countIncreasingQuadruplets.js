var countQuadruplets = function(nums) {
    const n = nums.length;
    const greater = Array.from({ length: n }, () => new Int32Array(n + 1));
    for (let k = n - 2; k >= 0; k--) {
        greater[k].set(greater[k + 1]);
        for (let v = 1; v < nums[k + 1]; v++) greater[k][v]++;
    }
    const less = new Int32Array(n + 1);
    let ans = 0;
    for (let j = 0; j < n; j++) {
        for (let k = j + 1; k < n; k++) {
            if (nums[k] < nums[j]) {
                ans += less[nums[k]] * greater[k][nums[j]];
            }
        }
        for (let v = nums[j] + 1; v <= n; v++) less[v]++;
    }
    return ans;
};
