var minStartValue = function(nums) {
    let sum = 0;
    let minSum = 0;
    for (let i = 0; i < nums.length; i++) {
        sum += nums[i];
        if (sum < minSum) minSum = sum;
    }
    return 1 - minSum;
};
