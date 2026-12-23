var maxTwoEvents = function(events) {
    const n = events.length;
    events.sort((a, b) => a[0] - b[0]);
    const suf = new Int32Array(n + 1);
    for (let i = n - 1; i >= 0; i--) {
        suf[i] = events[i][2] > suf[i + 1] ? events[i][2] : suf[i + 1];
    }
    let ans = 0;
    for (let i = 0; i < n; i++) {
        const end = events[i][1];
        const val = events[i][2];
        let lo = i + 1;
        let hi = n;
        while (lo < hi) {
            const mid = (lo + hi) >> 1;
            if (events[mid][0] > end) hi = mid;
            else lo = mid + 1;
        }
        const total = val + suf[lo];
        if (total > ans) ans = total;
    }
    return ans;
};
