var minimumMountainRemovals = function(nums) {
    const n = nums.length;
    const lis = new Int32Array(n).fill(1);
    const lds = new Int32Array(n).fill(1);
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < i; j++) {
            if (nums[j] < nums[i] && lis[j] + 1 > lis[i]) lis[i] = lis[j] + 1;
        }
    }
    for (let i = n - 1; i >= 0; i--) {
        for (let j = n - 1; j > i; j--) {
            if (nums[j] < nums[i] && lds[j] + 1 > lds[i]) lds[i] = lds[j] + 1;
        }
    }
    let best = 0;
    for (let i = 1; i < n - 1; i++) {
        if (lis[i] > 1 && lds[i] > 1) {
            const cur = lis[i] + lds[i] - 1;
            if (cur > best) best = cur;
        }
    }
    return n - best;
};
