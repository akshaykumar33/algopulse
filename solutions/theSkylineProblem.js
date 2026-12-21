var getSkyline = function(buildings) {
    const events = [];
    for (let i = 0; i < buildings.length; i++) {
        const [l, r, h] = buildings[i];
        events.push([l, 0, h]);
        events.push([r, 1, h]);
    }
    events.sort((a, b) => a[0] - b[0]);

    const heap = [0];
    const removed = new Map();

    const push = (val) => {
        heap.push(val);
        let i = heap.length - 1;
        while (i > 0) {
            const p = (i - 1) >> 1;
            if (heap[p] >= heap[i]) break;
            const tmp = heap[p];
            heap[p] = heap[i];
            heap[i] = tmp;
            i = p;
        }
    };

    const pop = () => {
        const top = heap[0];
        const last = heap.pop();
        if (heap.length > 0) {
            heap[0] = last;
            let i = 0;
            const n = heap.length;
            while (true) {
                let best = i;
                const l = (i << 1) + 1;
                const r = l + 1;
                if (l < n && heap[l] > heap[best]) best = l;
                if (r < n && heap[r] > heap[best]) best = r;
                if (best === i) break;
                const tmp = heap[i];
                heap[i] = heap[best];
                heap[best] = tmp;
                i = best;
            }
        }
        return top;
    };

    const ans = [];
    let i = 0;
    while (i < events.length) {
        const x = events[i][0];
        while (i < events.length && events[i][0] === x) {
            const type = events[i][1];
            const h = events[i][2];
            if (type === 0) {
                push(h);
            } else {
                removed.set(h, (removed.get(h) || 0) + 1);
            }
            i++;
        }
        while (heap.length > 0) {
            const c = removed.get(heap[0]) || 0;
            if (c > 0) {
                removed.set(heap[0], c - 1);
                pop();
            } else {
                break;
            }
        }
        const curH = heap[0];
        if (ans.length === 0 || ans[ans.length - 1][1] !== curH) {
            ans.push([x, curH]);
        }
    }
    return ans;
};
