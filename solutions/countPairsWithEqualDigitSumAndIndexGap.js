var countPairs = function(nums, d) {
    const n = nums.length;
    if (d >= n) return 0;
    const ds = new Uint8Array(n);
    for (let i = 0; i < n; i++) {
        let x = nums[i];
        let s = 0;
        while (x > 0) {
            s += x % 10;
            x = Math.floor(x / 10);
        }
        ds[i] = s;
    }
    const cnt = new Int32Array(82);
    let ans = 0;
    for (let j = d; j < n; j++) {
        cnt[ds[j - d]]++;
        ans += cnt[ds[j]];
    }
    return ans;
};
