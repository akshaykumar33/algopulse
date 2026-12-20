var sumImbalanceNumbers = function(nums) {
    const n = nums.length;
    let ans = 0;
    const seen = new Uint8Array(n + 2);
    for (let i = 0; i < n; i++) {
        seen.fill(0);
        let cur = 0;
        seen[nums[i]] = 1;
        for (let j = i + 1; j < n; j++) {
            const x = nums[j];
            if (!seen[x]) {
                const l = seen[x - 1];
                const r = seen[x + 1];
                if (l && r) cur--;
                else if (!l && !r) cur++;
                seen[x] = 1;
            }
            ans += cur;
        }
    }
    return ans;
};
