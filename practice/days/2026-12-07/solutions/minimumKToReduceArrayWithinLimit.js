var minimumK = function(nums) {
    let lo = 1, hi = 100000, ans = 100000;
    while (lo <= hi) {
        const mid = (lo + hi) >> 1;
        let ops = 0;
        const limit = mid * mid;
        for (let i = 0; i < nums.length; i++) {
            ops += Math.ceil(nums[i] / mid);
            if (ops > limit) break;
        }
        if (ops <= limit) {
            ans = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    return ans;
};
