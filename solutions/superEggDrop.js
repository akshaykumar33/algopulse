var superEggDrop = function(k, n) {
    const dp = new Int32Array(k + 1);
    let m = 0;
    while (dp[k] < n) {
        m++;
        for (let j = k; j >= 1; j--) {
            dp[j] += dp[j - 1] + 1;
        }
    }
    return m;
};
