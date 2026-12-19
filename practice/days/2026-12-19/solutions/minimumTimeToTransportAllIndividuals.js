var minTime = function(n, k, m, time, mul) {
    const full = (1 << n) - 1;
    const subMax = new Int32Array(1 << n);
    const subPop = new Int32Array(1 << n);
    for (let mask = 1; mask <= full; mask++) {
        const lsb = mask & -mask;
        const bit = Math.clz32(lsb) ^ 31;
        subMax[mask] = Math.max(subMax[mask ^ lsb], time[bit]);
        subPop[mask] = subPop[mask ^ lsb] + 1;
    }
    const totalStates = (1 << n) * m * 2;
    const dist = new Float64Array(totalStates).fill(Infinity);
    const enc = (mask, st, side) => ((mask * m) + st) * 2 + side;
    const heap = [];
    function push(d, state) {
        heap.push([d, state]);
        let i = heap.length - 1;
        while (i > 0) {
            const p = (i - 1) >> 1;
            if (heap[p][0] <= heap[i][0]) break;
            const t = heap[p]; heap[p] = heap[i]; heap[i] = t;
            i = p;
        }
    }
    function pop() {
        const top = heap[0];
        const last = heap.pop();
        if (heap.length > 0) {
            heap[0] = last;
            let i = 0, len = heap.length;
            while (true) {
                let s = i, l = 2 * i + 1, r = 2 * i + 2;
                if (l < len && heap[l][0] < heap[s][0]) s = l;
                if (r < len && heap[r][0] < heap[s][0]) s = r;
                if (s === i) break;
                const t = heap[i]; heap[i] = heap[s]; heap[s] = t;
                i = s;
            }
        }
        return top;
    }
    const start = enc(full, 0, 0);
    dist[start] = 0;
    push(0, start);
    while (heap.length > 0) {
        const [d, state] = pop();
        if (d > dist[state]) continue;
        const side = state & 1;
        const rem = state >> 1;
        const st = rem % m;
        const mask = (rem / m) | 0;
        if (mask === 0 && side === 1) return d;
        if (side === 0) {
            for (let sub = mask; sub > 0; sub = (sub - 1) & mask) {
                if (subPop[sub] > k) continue;
                const t = subMax[sub] * mul[st];
                const nst = (st + Math.floor(t)) % m;
                const ns = enc(mask ^ sub, nst, 1);
                if (d + t < dist[ns]) {
                    dist[ns] = d + t;
                    push(d + t, ns);
                }
            }
        } else {
            const dest = full ^ mask;
            for (let b = 0; b < n; b++) {
                if (!((dest >> b) & 1)) continue;
                const t = time[b] * mul[st];
                const nst = (st + Math.floor(t)) % m;
                const ns = enc(mask | (1 << b), nst, 0);
                if (d + t < dist[ns]) {
                    dist[ns] = d + t;
                    push(d + t, ns);
                }
            }
        }
    }
    return -1;
};
