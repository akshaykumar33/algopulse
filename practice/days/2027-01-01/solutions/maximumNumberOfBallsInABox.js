var countBalls = function(lowLimit, highLimit) {
    const cnt = new Int32Array(46);
    let ans = 0;
    for (let i = lowLimit; i <= highLimit; i++) {
        let x = i;
        let s = 0;
        while (x > 0) {
            s += x % 10;
            x = (x / 10) | 0;
        }
        cnt[s]++;
        if (cnt[s] > ans) ans = cnt[s];
    }
    return ans;
};
