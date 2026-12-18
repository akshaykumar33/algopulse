var minTaps = function(n, ranges) {
    const maxReach = new Int32Array(n + 1);
    for (let i = 0; i <= n; i++) {
        const l = Math.max(0, i - ranges[i]);
        const r = Math.min(n, i + ranges[i]);
        if (r > maxReach[l]) maxReach[l] = r;
    }
    let taps = 0, curEnd = 0, nextEnd = 0;
    for (let i = 0; i <= n; i++) {
        if (i > nextEnd) return -1;
        if (i > curEnd) {
            taps++;
            curEnd = nextEnd;
        }
        if (maxReach[i] > nextEnd) nextEnd = maxReach[i];
    }
    return taps;
};
