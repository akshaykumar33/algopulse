var minCost = function(arr, brr, k) {
    const n = arr.length;
    let direct = 0;
    for (let i = 0; i < n; i++) {
        direct += Math.abs(arr[i] - brr[i]);
    }
    const a = Int32Array.from(arr).sort();
    const b = Int32Array.from(brr).sort();
    let reord = k;
    for (let i = 0; i < n; i++) {
        reord += Math.abs(a[i] - b[i]);
    }
    return Math.min(direct, reord);
};
