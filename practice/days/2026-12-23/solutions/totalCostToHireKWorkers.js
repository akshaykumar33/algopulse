var totalCost = function(costs, k, candidates) {
    function push(h, val) {
        let i = h.length;
        h.push(val);
        while (i > 0) {
            const p = (i - 1) >> 1;
            if (h[i] < h[p]) {
                const tmp = h[i]; h[i] = h[p]; h[p] = tmp;
                i = p;
            } else break;
        }
    }
    function pop(h) {
        const top = h[0];
        const last = h.pop();
        const len = h.length;
        if (len > 0) {
            h[0] = last;
            let i = 0;
            while (true) {
                const l = (i << 1) + 1;
                const r = l + 1;
                let best = i;
                if (l < len && h[l] < h[best]) best = l;
                if (r < len && h[r] < h[best]) best = r;
                if (best !== i) {
                    const tmp = h[i]; h[i] = h[best]; h[best] = tmp;
                    i = best;
                } else break;
            }
        }
        return top;
    }
    const leftHeap = [];
    const rightHeap = [];
    let l = 0;
    let r = costs.length - 1;
    while (l <= r && leftHeap.length < candidates) {
        push(leftHeap, costs[l++]);
    }
    while (l <= r && rightHeap.length < candidates) {
        push(rightHeap, costs[r--]);
    }
    let total = 0;
    for (let i = 0; i < k; i++) {
        const lv = leftHeap.length > 0 ? leftHeap[0] : Infinity;
        const rv = rightHeap.length > 0 ? rightHeap[0] : Infinity;
        if (lv <= rv) {
            total += pop(leftHeap);
            if (l <= r) push(leftHeap, costs[l++]);
        } else {
            total += pop(rightHeap);
            if (l <= r) push(rightHeap, costs[r--]);
        }
    }
    return total;
};
