var centeredSubarrays = function(nums) {
    const n = nums.length;
    let ans = 0;
    for (let i = 0; i < n; i++) {
        let sum = 0;
        const seen = new Set();
        for (let j = i; j < n; j++) {
            sum += nums[j];
            seen.add(nums[j]);
            if (seen.has(sum)) ans++;
        }
    }
    return ans;
};
