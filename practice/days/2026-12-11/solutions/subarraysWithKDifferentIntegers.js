var subarraysWithKDistinct = function(nums, k) {
    const n = nums.length;
    const atMost = (limit) => {
        if (limit <= 0) return 0;
        const freq = new Int32Array(n + 1);
        let l = 0;
        let distinct = 0;
        let res = 0;
        for (let r = 0; r < n; r++) {
            if (freq[nums[r]]++ === 0) distinct++;
            while (distinct > limit) {
                if (--freq[nums[l++]] === 0) distinct--;
            }
            res += r - l + 1;
        }
        return res;
    };
    return atMost(k) - atMost(k - 1);
};
