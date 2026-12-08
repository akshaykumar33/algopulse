var smallestBalancedIndex = function(nums) {
    const n = nums.length;
    let leftSum = 0;
    for (let i = 0; i < n; i++) leftSum += nums[i];
    let rightProd = 1;
    let over = false;
    let best = -1;
    for (let i = n - 1; i >= 0; i--) {
        leftSum -= nums[i];
        if (!over && leftSum === rightProd) best = i;
        if (!over) {
            if (rightProd > Math.floor(leftSum / nums[i]) + 1) over = true;
            else rightProd *= nums[i];
        }
    }
    return best;
};
