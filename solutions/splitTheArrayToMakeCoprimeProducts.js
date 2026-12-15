var findValidSplit = function(nums) {
    const n = nums.length;
    if (n <= 1) return -1;
    let maxV = 1;
    for (let i = 0; i < n; i++) {
        if (nums[i] > maxV) maxV = nums[i];
    }
    const spf = new Int32Array(maxV + 1);
    for (let i = 2; i * i <= maxV; i++) {
        if (spf[i] === 0) {
            for (let j = i * i; j <= maxV; j += i) {
                if (spf[j] === 0) spf[j] = i;
            }
        }
    }
    for (let i = 2; i <= maxV; i++) {
        if (spf[i] === 0) spf[i] = i;
    }
    const first = new Int32Array(maxV + 1);
    first.fill(-1);
    const jump = new Int32Array(n);
    for (let i = 0; i < n; i++) {
        jump[i] = i;
        let x = nums[i];
        while (x > 1) {
            const p = spf[x];
            while (x % p === 0) x = (x / p) | 0;
            if (first[p] === -1) first[p] = i;
            const f = first[p];
            if (i > jump[f]) jump[f] = i;
        }
    }
    let maxReach = 0;
    for (let i = 0; i < n - 1; i++) {
        if (jump[i] > maxReach) maxReach = jump[i];
        if (maxReach === i) return i;
    }
    return -1;
};
