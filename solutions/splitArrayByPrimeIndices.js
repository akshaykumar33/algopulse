var splitArray = function(nums) {
    const n = nums.length;
    const isPrime = new Uint8Array(n);
    if (n > 2) {
        isPrime.fill(1, 2);
        for (let p = 2; p * p < n; p++) {
            if (isPrime[p]) {
                for (let m = p * p; m < n; m += p) {
                    isPrime[m] = 0;
                }
            }
        }
    }
    let diff = 0;
    for (let i = 0; i < n; i++) {
        if (isPrime[i]) diff += nums[i];
        else diff -= nums[i];
    }
    return Math.abs(diff);
};
