var minOperations = function(nums) {
    const st = [];
    let ans = 0;
    for (let i = 0; i < nums.length; i++) {
        const x = nums[i];
        while (st.length > 0 && st[st.length - 1] > x) {
            st.pop();
        }
        if (x > 0 && (st.length === 0 || st[st.length - 1] < x)) {
            st.push(x);
            ans++;
        }
    }
    return ans;
};
