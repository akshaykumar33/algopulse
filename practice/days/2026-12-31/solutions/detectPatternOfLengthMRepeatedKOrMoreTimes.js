var containsPattern = function(arr, m, k) {
    const need = (k - 1) * m;
    let count = 0;
    for (let i = 0; i + m < arr.length; i++) {
        if (arr[i] === arr[i + m]) {
            count++;
            if (count === need) return true;
        } else {
            count = 0;
        }
    }
    return false;
};
