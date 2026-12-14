var countMatchingSubarrays = function(nums, pattern) {
    const n = nums.length;
    const m = pattern.length;
    const lps = new Int32Array(m);
    for (let i = 1, len = 0; i < m; ) {
        if (pattern[i] === pattern[len]) {
            lps[i++] = ++len;
        } else if (len > 0) {
            len = lps[len - 1];
        } else {
            lps[i++] = 0;
        }
    }
    let ans = 0;
    let j = 0;
    for (let i = 0; i < n - 1; i++) {
        const diff = nums[i + 1] > nums[i] ? 1 : (nums[i + 1] < nums[i] ? -1 : 0);
        while (j > 0 && diff !== pattern[j]) j = lps[j - 1];
        if (diff === pattern[j]) j++;
        if (j === m) {
            ans++;
            j = lps[j - 1];
        }
    }
    return ans;
};
