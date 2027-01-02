var minInterval = function(intervals, queries) {
    intervals.sort((a, b) => a[0] - b[0]);
    const m = queries.length;
    const order = new Array(m);
    for (let i = 0; i < m; i++) order[i] = i;
    order.sort((a, b) => queries[a] - queries[b]);

    const hSize = [];
    const hEnd = [];

    function push(sz, end) {
        let i = hSize.length;
        hSize.push(sz);
        hEnd.push(end);
        while (i > 0) {
            const p = (i - 1) >> 1;
            if (hSize[p] <= hSize[i]) break;
            let t = hSize[p]; hSize[p] = hSize[i]; hSize[i] = t;
            t = hEnd[p]; hEnd[p] = hEnd[i]; hEnd[i] = t;
            i = p;
        }
    }

    function pop() {
        const n = hSize.length - 1;
        hSize[0] = hSize[n];
        hEnd[0] = hEnd[n];
        hSize.pop();
        hEnd.pop();
        let i = 0;
        while (true) {
            let l = (i << 1) + 1;
            let r = l + 1;
            let s = i;
            if (l < n && hSize[l] < hSize[s]) s = l;
            if (r < n && hSize[r] < hSize[s]) s = r;
            if (s === i) break;
            let t = hSize[i]; hSize[i] = hSize[s]; hSize[s] = t;
            t = hEnd[i]; hEnd[i] = hEnd[s]; hEnd[s] = t;
            i = s;
        }
    }

    const ans = new Array(m);
    let idx = 0;
    const n = intervals.length;
    for (let k = 0; k < m; k++) {
        const qi = order[k];
        const q = queries[qi];
        while (idx < n && intervals[idx][0] <= q) {
            const l = intervals[idx][0];
            const r = intervals[idx][1];
            push(r - l + 1, r);
            idx++;
        }
        while (hSize.length > 0 && hEnd[0] < q) {
            pop();
        }
        ans[qi] = hSize.length > 0 ? hSize[0] : -1;
    }
    return ans;
};
