var intersectionSizeTwo = function(intervals) {
    intervals.sort((a, b) => a[1] - b[1] || b[0] - a[0]);
    let p1 = -1;
    let p2 = -1;
    let ans = 0;
    for (let i = 0; i < intervals.length; i++) {
        const s = intervals[i][0];
        const e = intervals[i][1];
        if (s <= p1) continue;
        if (s <= p2) {
            ans++;
            p1 = p2;
            p2 = e;
        } else {
            ans += 2;
            p1 = e - 1;
            p2 = e;
        }
    }
    return ans;
};
