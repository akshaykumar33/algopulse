var sumOfUnique = function(nums) {
    const cnt = new Int32Array(101);
    for (let i = 0; i < nums.length; i++) {
        cnt[nums[i]]++;
    }
    let sum = 0;
    for (let i = 1; i <= 100; i++) {
        if (cnt[i] === 1) sum += i;
    }
    return sum;
};
