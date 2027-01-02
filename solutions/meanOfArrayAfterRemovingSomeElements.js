var trimMean = function(arr) {
    arr.sort((a, b) => a - b);
    const n = arr.length;
    const k = n / 20;
    let sum = 0;
    for (let i = k; i < n - k; i++) {
        sum += arr[i];
    }
    return sum / (n - 2 * k);
};
