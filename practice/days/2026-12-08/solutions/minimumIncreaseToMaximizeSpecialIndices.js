var minIncrease = function(nums) {
    const n = nums.length;
    function cost(i) {
        const need = (nums[i - 1] > nums[i + 1] ? nums[i - 1] : nums[i + 1]) + 1;
        return need > nums[i] ? need - nums[i] : 0;
    }
    if ((n & 1) === 1) {
        let ans = 0;
        for (let i = 1; i < n - 1; i += 2) ans += cost(i);
        return ans;
    }
    let rightEven = 0;
    for (let i = 2; i < n - 1; i += 2) rightEven += cost(i);
    let best = rightEven;
    let leftOdd = 0;
    for (let i = 1; i < n - 1; i += 2) {
        leftOdd += cost(i);
        rightEven -= cost(i + 1);
        if (leftOdd + rightEven < best) best = leftOdd + rightEven;
    }
    return best;
};
