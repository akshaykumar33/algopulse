var maximumValueSum = function(nums, k, edges) {
    let sum = 0, cnt = 0, minDiff = Infinity;
    for (const x of nums) {
        const y = x ^ k;
        if (y > x) {
            sum += y;
            cnt++;
            if (y - x < minDiff) minDiff = y - x;
        } else {
            sum += x;
            if (x - y < minDiff) minDiff = x - y;
        }
    }
    return cnt % 2 === 0 ? sum : sum - minDiff;
};
