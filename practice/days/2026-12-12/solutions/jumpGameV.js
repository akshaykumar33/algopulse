var maxJumps = function(arr, d) {
    const n = arr.length;
    const idx = new Int32Array(n);
    for (let i = 0; i < n; i++) idx[i] = i;
    idx.sort((a, b) => arr[a] - arr[b]);

    const dp = new Int32Array(n).fill(1);
    let ans = 1;

    for (let k = 0; k < n; k++) {
        const i = idx[k];
        const leftBound = Math.max(0, i - d);
        for (let j = i - 1; j >= leftBound; j--) {
            if (arr[j] >= arr[i]) break;
            if (dp[j] + 1 > dp[i]) dp[i] = dp[j] + 1;
        }
        const rightBound = Math.min(n - 1, i + d);
        for (let j = i + 1; j <= rightBound; j++) {
            if (arr[j] >= arr[i]) break;
            if (dp[j] + 1 > dp[i]) dp[i] = dp[j] + 1;
        }
        if (dp[i] > ans) ans = dp[i];
    }

    return ans;
};
