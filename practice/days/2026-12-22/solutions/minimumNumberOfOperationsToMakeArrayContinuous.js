var minOperations = function(nums) {
    const n = nums.length;
    const sorted = nums.slice().sort((a, b) => a - b);
    let m = 0;
    for (let i = 0; i < n; i++) {
        if (i === 0 || sorted[i] !== sorted[i - 1]) {
            sorted[m++] = sorted[i];
        }
    }
    let l = 0;
    let best = 0;
    for (let r = 0; r < m; r++) {
        while (sorted[r] - sorted[l] >= n) l++;
        const len = r - l + 1;
        if (len > best) best = len;
    }
    return n - best;
};
