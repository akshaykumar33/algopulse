var validSubarraySize = function(nums, threshold) {
    const n = nums.length;
    const left = new Int32Array(n);
    const right = new Int32Array(n);
    const st = new Int32Array(n);
    let top = 0;
    for (let i = 0; i < n; i++) {
        while (top > 0 && nums[st[top - 1]] >= nums[i]) {
            top--;
        }
        left[i] = top > 0 ? st[top - 1] : -1;
        st[top++] = i;
    }
    top = 0;
    for (let i = n - 1; i >= 0; i--) {
        while (top > 0 && nums[st[top - 1]] >= nums[i]) {
            top--;
        }
        right[i] = top > 0 ? st[top - 1] : n;
        st[top++] = i;
    }
    for (let i = 0; i < n; i++) {
        const k = right[i] - left[i] - 1;
        if (nums[i] * k > threshold) return k;
    }
    return -1;
};
