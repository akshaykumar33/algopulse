var minRange = function(a, b, c) {
    const arr = [a, b, c];
    arr.sort((x, y) => x - y);
    const diff = arr[2] - arr[0];
    return diff < arr[1] ? diff : arr[1];
};
