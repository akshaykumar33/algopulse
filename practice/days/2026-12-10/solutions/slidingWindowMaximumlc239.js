var maxSlidingWindow = function(nums, k) {
    const n = nums.length;
    const dq = new Int32Array(n);
    const res = new Array(n - k + 1);
    let head = 0;
    let tail = 0;
    for (let i = 0; i < n; i++) {
        while (head < tail && dq[head] <= i - k) {
            head++;
        }
        const v = nums[i];
        while (head < tail && nums[dq[tail - 1]] <= v) {
            tail--;
        }
        dq[tail++] = i;
        if (i >= k - 1) {
            res[i - k + 1] = nums[dq[head]];
        }
    }
    return res;
};
