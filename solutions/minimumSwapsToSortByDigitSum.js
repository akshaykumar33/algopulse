var minSwaps = function(nums) {
    const n = nums.length;
    const dsum = new Int32Array(n);
    const idx = new Int32Array(n);
    for (let i = 0; i < n; i++) {
        idx[i] = i;
        let x = nums[i], s = 0;
        while (x > 0) { s += x % 10; x = Math.floor(x / 10); }
        dsum[i] = s;
    }
    idx.sort((i, j) => dsum[i] !== dsum[j] ? dsum[i] - dsum[j] : nums[i] - nums[j]);
    const vis = new Uint8Array(n);
    let swaps = 0;
    for (let i = 0; i < n; i++) {
        if (vis[i] || idx[i] === i) continue;
        let cyc = 0;
        let j = i;
        while (!vis[j]) {
            vis[j] = 1;
            j = idx[j];
            cyc++;
        }
        swaps += cyc - 1;
    }
    return swaps;
};
