var isPossible = function(target) {
    const n = target.length;
    if (n === 1) return target[0] === 1;

    const heap = target.slice();
    let sum = 0;
    for (let i = 0; i < n; i++) sum += heap[i];

    for (let i = (n >> 1) - 1; i >= 0; i--) {
        let cur = i;
        while (true) {
            let best = cur;
            const l = (cur << 1) + 1;
            const r = l + 1;
            if (l < n && heap[l] > heap[best]) best = l;
            if (r < n && heap[r] > heap[best]) best = r;
            if (best === cur) break;
            const tmp = heap[cur];
            heap[cur] = heap[best];
            heap[best] = tmp;
            cur = best;
        }
    }

    while (heap[0] > 1) {
        const maxVal = heap[0];
        const rest = sum - maxVal;
        if (rest === 1) return true;
        if (rest === 0 || maxVal <= rest) return false;
        const prev = maxVal % rest;
        if (prev === 0) return false;
        sum = rest + prev;
        heap[0] = prev;
        let cur = 0;
        while (true) {
            let best = cur;
            const l = (cur << 1) + 1;
            const r = l + 1;
            if (l < n && heap[l] > heap[best]) best = l;
            if (r < n && heap[r] > heap[best]) best = r;
            if (best === cur) break;
            const tmp = heap[cur];
            heap[cur] = heap[best];
            heap[best] = tmp;
            cur = best;
        }
    }

    return true;
};
