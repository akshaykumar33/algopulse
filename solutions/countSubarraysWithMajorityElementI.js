var countMajoritySubarrays = function(nums, target) {
    const n = nums.length;
    let ans = 0;
    for (let i = 0; i < n; i++) {
        let diff = 0;
        for (let j = i; j < n; j++) {
            diff += nums[j] === target ? 1 : -1;
            if (diff > 0) ans++;
        }
    }
    return ans;
};
