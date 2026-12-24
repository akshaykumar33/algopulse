var countSubarrays = function(nums) {
    const seen = new Set();
    for (let i = 0; i < nums.length; i++) seen.add(nums[i]);
    return nums.length - seen.size;
};
