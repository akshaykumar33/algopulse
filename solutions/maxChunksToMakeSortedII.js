var maxChunksToSorted = function(arr) {
    const n = arr.length;
    const sufMin = new Int32Array(n);
    sufMin[n - 1] = arr[n - 1];
    for (let i = n - 2; i >= 0; i--) {
        sufMin[i] = arr[i] < sufMin[i + 1] ? arr[i] : sufMin[i + 1];
    }
    let chunks = 1;
    let prefMax = arr[0];
    for (let i = 0; i < n - 1; i++) {
        if (arr[i] > prefMax) prefMax = arr[i];
        if (prefMax <= sufMin[i + 1]) chunks++;
    }
    return chunks;
};
