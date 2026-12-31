var minSubsequence = function(nums) {
    const sorted = nums.slice().sort((a, b) => b - a);
    let total = 0;
    for (let i = 0; i < sorted.length; i++) total += sorted[i];
    const res = [];
    let cur = 0;
    for (let i = 0; i < sorted.length; i++) {
        cur += sorted[i];
        res.push(sorted[i]);
        if (cur > total - cur) break;
    }
    return res;
};
