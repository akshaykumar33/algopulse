var longestBalanced = function(nums) {
    const n = nums.length;
    const seen = new Int32Array(100001);
    let best = 0;
    for (let l = 0; l < n; l++) {
        const tag = l + 1;
        let ce = 0, co = 0;
        for (let r = l; r < n; r++) {
            const v = nums[r];
            if (seen[v] !== tag) {
                seen[v] = tag;
                if (v & 1) co++;
                else ce++;
            }
            if (ce === co && r - l + 1 > best) best = r - l + 1;
        }
    }
    return best;
};
