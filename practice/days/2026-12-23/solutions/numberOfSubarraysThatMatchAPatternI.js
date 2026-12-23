var countMatchingSubarrays = function(nums, pattern) {
    const n = nums.length;
    const m = pattern.length;
    const textLen = n - 1;
    const text = new Int8Array(textLen);
    for (let i = 0; i < textLen; i++) {
        if (nums[i + 1] > nums[i]) text[i] = 1;
        else if (nums[i + 1] === nums[i]) text[i] = 0;
        else text[i] = -1;
    }
    const lps = new Int32Array(m);
    for (let i = 1, j = 0; i < m; i++) {
        while (j > 0 && pattern[i] !== pattern[j]) j = lps[j - 1];
        if (pattern[i] === pattern[j]) j++;
        lps[i] = j;
    }
    let ans = 0;
    for (let i = 0, j = 0; i < textLen; i++) {
        while (j > 0 && text[i] !== pattern[j]) j = lps[j - 1];
        if (text[i] === pattern[j]) {
            j++;
            if (j === m) {
                ans++;
                j = lps[j - 1];
            }
        }
    }
    return ans;
};
