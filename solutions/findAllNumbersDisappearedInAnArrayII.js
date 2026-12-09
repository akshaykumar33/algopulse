var findDisappearedNumbers = function(nums, lower, upper) {
    const seen = new Uint8Array(upper + 1);
    for (let i = 0; i < nums.length; i++) {
        const x = nums[i];
        if (x >= lower && x <= upper) seen[x] = 1;
    }
    const res = [];
    let x = lower;
    while (x <= upper) {
        if (seen[x] === 1) {
            x++;
            continue;
        }
        const start = x;
        while (x <= upper && seen[x] === 0) x++;
        res.push([start, x - 1]);
    }
    return res;
};
