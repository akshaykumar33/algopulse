var mincostToHireWorkers = function(quality, wage, k) {
    const n = quality.length;
    const idx = new Int32Array(n);
    for (let i = 0; i < n; i++) idx[i] = i;
    idx.sort((a, b) => wage[a] * quality[b] - wage[b] * quality[a]);

    const heap = new Int32Array(k + 1);
    let hSize = 0;
    const push = (v) => {
        let i = hSize++;
        heap[i] = v;
        while (i > 0) {
            const p = (i - 1) >> 1;
            if (heap[p] >= heap[i]) break;
            const t = heap[p];
            heap[p] = heap[i];
            heap[i] = t;
            i = p;
        }
    };
    const pop = () => {
        const top = heap[0];
        heap[0] = heap[--hSize];
        let i = 0;
        while (true) {
            const l = (i << 1) + 1;
            if (l >= hSize) break;
            const r = l + 1;
            let best = l;
            if (r < hSize && heap[r] > heap[l]) best = r;
            if (heap[i] >= heap[best]) break;
            const t = heap[i];
            heap[i] = heap[best];
            heap[best] = t;
            i = best;
        }
        return top;
    };

    let qSum = 0;
    let ans = Infinity;
    for (let t = 0; t < n; t++) {
        const i = idx[t];
        const q = quality[i];
        qSum += q;
        push(q);
        if (hSize > k) qSum -= pop();
        if (hSize === k) {
            const cost = qSum * (wage[i] / q);
            if (cost < ans) ans = cost;
        }
    }
    return ans;
};
