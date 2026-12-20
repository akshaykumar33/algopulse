var minMaxSubarraySum = function(nums, k) {
    const n = nums.length;
    const left = new Int32Array(n);
    const right = new Int32Array(n);
    const st = [];

    function tri(x) {
        return x > 0 ? (x * (x + 1)) / 2 : 0;
    }

    function countSub(l, r) {
        return tri(k) - tri(k - l) - tri(k - r) + tri(k - l - r);
    }

    for (let i = 0; i < n; i++) {
        while (st.length > 0 && nums[st[st.length - 1]] < nums[i]) st.pop();
        left[i] = st.length > 0 ? st[st.length - 1] : -1;
        st.push(i);
    }
    st.length = 0;
    for (let i = n - 1; i >= 0; i--) {
        while (st.length > 0 && nums[st[st.length - 1]] <= nums[i]) st.pop();
        right[i] = st.length > 0 ? st[st.length - 1] : n;
        st.push(i);
    }
    let ans = 0;
    for (let i = 0; i < n; i++) {
        ans += nums[i] * countSub(i - left[i], right[i] - i);
    }

    st.length = 0;
    for (let i = 0; i < n; i++) {
        while (st.length > 0 && nums[st[st.length - 1]] > nums[i]) st.pop();
        left[i] = st.length > 0 ? st[st.length - 1] : -1;
        st.push(i);
    }
    st.length = 0;
    for (let i = n - 1; i >= 0; i--) {
        while (st.length > 0 && nums[st[st.length - 1]] >= nums[i]) st.pop();
        right[i] = st.length > 0 ? st[st.length - 1] : n;
        st.push(i);
    }
    for (let i = 0; i < n; i++) {
        ans += nums[i] * countSub(i - left[i], right[i] - i);
    }

    return ans;
};
