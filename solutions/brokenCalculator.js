var brokenCalc = function(startValue, target) {
    let ans = 0;
    while (target > startValue) {
        if (target & 1) target++;
        else target = Math.floor(target / 2);
        ans++;
    }
    return ans + (startValue - target);
};
