var minimumReplacement = function(nums) {
    let ans = 0;
    const n = nums.length;
    let limit = nums[n - 1];
    for (let i = n - 2; i >= 0; i--) {
        const x = nums[i];
        if (x <= limit) {
            limit = x;
        } else {
            const k = Math.floor((x + limit - 1) / limit);
            ans += k - 1;
            limit = Math.floor(x / k);
        }
    }
    return ans;
};
