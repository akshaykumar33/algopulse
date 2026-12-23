var countIntersectingIntervals = function(intervals) {
    const n = intervals.length;
    const starts = new Int32Array(n);
    const ends = new Int32Array(n);
    for (let i = 0; i < n; i++) {
        starts[i] = intervals[i][0];
        ends[i] = intervals[i][1];
    }
    starts.sort();
    ends.sort();
    let disjoint = 0;
    let j = 0;
    for (let i = 0; i < n; i++) {
        const s = starts[i];
        while (j < n && ends[j] < s) j++;
        disjoint += j;
    }
    return n * (n - 1) / 2 - disjoint;
};
