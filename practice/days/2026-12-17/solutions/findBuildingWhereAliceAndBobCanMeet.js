var leftmostBuildingQueries = function(heights, queries) {
    const n = heights.length;
    const q = queries.length;
    const ans = new Array(q).fill(-1);
    const deferred = Array.from({ length: n }, () => []);
    for (let i = 0; i < q; i++) {
        let a = queries[i][0];
        let b = queries[i][1];
        if (a > b) { const t = a; a = b; b = t; }
        if (a === b || heights[a] < heights[b]) {
            ans[i] = b;
        } else {
            deferred[b].push([heights[a], i]);
        }
    }
    const heap = [];
    function push(item) {
        heap.push(item);
        let i = heap.length - 1;
        while (i > 0) {
            const p = (i - 1) >> 1;
            if (heap[p][0] <= heap[i][0]) break;
            const tmp = heap[p]; heap[p] = heap[i]; heap[i] = tmp;
            i = p;
        }
    }
    function pop() {
        const top = heap[0];
        const last = heap.pop();
        if (heap.length > 0) {
            heap[0] = last;
            let i = 0;
            const m = heap.length;
            while (true) {
                let s = i;
                const l = 2 * i + 1;
                const r = 2 * i + 2;
                if (l < m && heap[l][0] < heap[s][0]) s = l;
                if (r < m && heap[r][0] < heap[s][0]) s = r;
                if (s === i) break;
                const tmp = heap[i]; heap[i] = heap[s]; heap[s] = tmp;
                i = s;
            }
        }
        return top;
    }
    for (let i = 0; i < n; i++) {
        while (heap.length > 0 && heap[0][0] < heights[i]) {
            const [, qi] = pop();
            ans[qi] = i;
        }
        for (const item of deferred[i]) push(item);
    }
    return ans;
};
