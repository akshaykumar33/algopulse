var xorGame = function(nums) {
    let x = 0;
    for (let i = 0; i < nums.length; i++) x ^= nums[i];
    return x === 0 || (nums.length & 1) === 0;
};
