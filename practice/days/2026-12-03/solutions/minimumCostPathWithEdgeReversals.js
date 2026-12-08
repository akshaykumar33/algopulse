var minCost = function(n, edges) {
    const m = edges.length;
    const totalEdges = m * 2;
    const head = new Int32Array(n).fill(-1);
    const to = new Int32Array(totalEdges);
    const wt = new Int32Array(totalEdges);
    const next = new Int32Array(totalEdges);
    let ptr = 0;
    for (let i = 0; i < m; i++) {
        const u = edges[i][0];
        const v = edges[i][1];
        const w = edges[i][2];
        to[ptr] = v;
        wt[ptr] = w;
        next[ptr] = head[u];
        head[u] = ptr++;
        to[ptr] = u;
        wt[ptr] = w * 2;
        next[ptr] = head[v];
        head[v] = ptr++;
    }
    const INF = 1e15;
    const dist = new Float64Array(n).fill(INF);
    dist[0] = 0;
    const heap = [0];
    while (heap.length > 0) {
        const top = heap[0];
        const last = heap.pop();
        if (heap.length > 0) {
            heap[0] = last;
            let idx = 0;
            const len = heap.length;
            while (true) {
                const l = idx * 2 + 1;
                if (l >= len) break;
                const r = l + 1;
                let best = l;
                if (r < len && heap[r] < heap[l]) best = r;
                if (heap[best] < heap[idx]) {
                    const tmp = heap[idx];
                    heap[idx] = heap[best];
                    heap[best] = tmp;
                    idx = best;
                } else break;
            }
        }
        const u = top % n;
        const d = (top - u) / n;
        if (d > dist[u]) continue;
        if (u === n - 1) return d;
        for (let e = head[u]; e !== -1; e = next[e]) {
            const v = to[e];
            const nd = d + wt[e];
            if (nd < dist[v]) {
                dist[v] = nd;
                const val = nd * n + v;
                let idx = heap.length;
                heap.push(val);
                while (idx > 0) {
                    const p = (idx - 1) >> 1;
                    if (heap[p] > heap[idx]) {
                        const tmp = heap[p];
                        heap[p] = heap[idx];
                        heap[idx] = tmp;
                        idx = p;
                    } else break;
                }
            }
        }
    }
    return -1;
};
