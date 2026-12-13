var bestRotation = function(nums) {
    const n = nums.length;
    const diff = new Int32Array(n);
    let score = 0;
    for (let i = 0; i < n; i++) {
        if (nums[i] <= i) score++;
        const lose = (i - nums[i] + 1 + n) % n;
        const gain = (i + 1) % n;
        diff[lose]--;
        diff[gain]++;
    }
    let best = score;
    let ans = 0;
    for (let k = 1; k < n; k++) {
        score += diff[k];
        if (score > best) {
            best = score;
            ans = k;
        }
    }
    return ans;
};
