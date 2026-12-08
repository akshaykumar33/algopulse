var longestEqualSubarray = function(nums, k) {
    const n = nums.length;
    const pos = Array.from({ length: n + 1 }, () => []);
    for (let i = 0; i < n; i++) pos[nums[i]].push(i);
    let ans = 0;
    for (let v = 1; v <= n; v++) {
        const arr = pos[v];
        if (arr.length <= ans) continue;
        let l = 0;
        for (let r = 0; r < arr.length; r++) {
            while ((arr[r] - arr[l]) - (r - l) > k) l++;
            const cur = r - l + 1;
            if (cur > ans) ans = cur;
        }
    }
    return ans;
};
