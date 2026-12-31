var constrainedSubsetSum = function(nums, k) {
    const n = nums.length;
    const dp = new Int32Array(n);
    const dq = new Int32Array(n);
    let head = 0;
    let tail = 0;
    let ans = nums[0];
    for (let i = 0; i < n; i++) {
        if (head < tail && dq[head] < i - k) head++;
        const prev = head < tail && dp[dq[head]] > 0 ? dp[dq[head]] : 0;
        const val = nums[i] + prev;
        dp[i] = val;
        if (val > ans) ans = val;
        while (head < tail && dp[dq[tail - 1]] <= val) tail--;
        dq[tail++] = i;
    }
    return ans;
};
