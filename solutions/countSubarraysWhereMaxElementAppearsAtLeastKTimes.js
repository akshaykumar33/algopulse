var countSubarrays = function(nums, k) {
    let mx = nums[0];
    for (let i = 1; i < nums.length; i++) {
        if (nums[i] > mx) mx = nums[i];
    }
    let ans = 0;
    let cnt = 0;
    let l = 0;
    for (let r = 0; r < nums.length; r++) {
        if (nums[r] === mx) cnt++;
        while (cnt >= k) {
            if (nums[l] === mx) cnt--;
            l++;
        }
        ans += l;
    }
    return ans;
};
