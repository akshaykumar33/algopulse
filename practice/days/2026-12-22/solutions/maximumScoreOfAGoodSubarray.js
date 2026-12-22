var maximumScore = function(nums, k) {
    const n = nums.length;
    let l = k;
    let r = k;
    let mn = nums[k];
    let ans = mn;

    while (l > 0 || r < n - 1) {
        const leftVal = l > 0 ? nums[l - 1] : -1;
        const rightVal = r < n - 1 ? nums[r + 1] : -1;
        if (leftVal > rightVal) {
            l--;
            if (leftVal < mn) mn = leftVal;
        } else {
            r++;
            if (rightVal < mn) mn = rightVal;
        }
        const score = mn * (r - l + 1);
        if (score > ans) ans = score;
    }

    return ans;
};
