var minZeroArray = function(nums, queries) {
    let ans = 0;
    for (let i = 0; i < nums.length; i++) {
        const target = nums[i];
        if (target === 0) continue;
        const capMask = (1n << BigInt(target + 1)) - 1n;
        let bs = 1n;
        let found = -1;
        for (let q = 0; q < queries.length; q++) {
            if (queries[q][0] <= i && i <= queries[q][1]) {
                bs = (bs | (bs << BigInt(queries[q][2]))) & capMask;
                if ((bs >> BigInt(target)) & 1n) {
                    found = q + 1;
                    break;
                }
            }
        }
        if (found === -1) return -1;
        if (found > ans) ans = found;
    }
    return ans;
};
