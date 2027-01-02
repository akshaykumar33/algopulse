var sumBase = function(n, k) {
    let sum = 0;
    let x = n;
    while (x > 0) {
        sum += x % k;
        x = (x / k) | 0;
    }
    return sum;
};
