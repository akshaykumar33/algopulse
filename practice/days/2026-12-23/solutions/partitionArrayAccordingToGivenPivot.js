var pivotArray = function(nums, pivot) {
    const n = nums.length;
    const ans = new Array(n);
    let idx = 0;
    let eq = 0;
    for (let i = 0; i < n; i++) {
        if (nums[i] < pivot) ans[idx++] = nums[i];
        else if (nums[i] === pivot) eq++;
    }
    for (let i = 0; i < eq; i++) ans[idx++] = pivot;
    for (let i = 0; i < n; i++) {
        if (nums[i] > pivot) ans[idx++] = nums[i];
    }
    return ans;
};
