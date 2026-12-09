var mostCompetitive = function(nums, k) {
    const n = nums.length;
    const st = [];
    for (let i = 0; i < n; i++) {
        const x = nums[i];
        while (st.length > 0 && st[st.length - 1] > x && st.length + (n - i) > k) {
            st.pop();
        }
        if (st.length < k) st.push(x);
    }
    return st;
};
