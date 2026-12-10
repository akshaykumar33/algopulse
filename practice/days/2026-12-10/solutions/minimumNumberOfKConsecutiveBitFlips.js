var minKBitFlips = function(nums, k) {
    const n = nums.length;
    const diff = new Uint8Array(n + 1);
    let flip = 0;
    let ans = 0;
    for (let i = 0; i < n; i++) {
        flip ^= diff[i];
        if ((nums[i] ^ flip) === 0) {
            if (i + k > n) return -1;
            ans++;
            flip ^= 1;
            diff[i + k] ^= 1;
        }
    }
    return ans;
};
