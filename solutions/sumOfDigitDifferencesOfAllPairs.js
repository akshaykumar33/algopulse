var sumDigitDifferences = function(nums) {
    const n = nums.length;
    let ans = 0;
    let p = 1;
    const totalPairs = (n * (n - 1)) / 2;
    const cnt = new Int32Array(10);
    while (p <= nums[0]) {
        cnt.fill(0);
        for (let i = 0; i < n; i++) {
            cnt[Math.floor(nums[i] / p) % 10]++;
        }
        let same = 0;
        for (let d = 0; d < 10; d++) {
            same += (cnt[d] * (cnt[d] - 1)) / 2;
        }
        ans += totalPairs - same;
        p *= 10;
    }
    return ans;
};
