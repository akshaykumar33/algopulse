var minTime = function(n, edges) {
    if (n === 1) return 0;
    const adj = Array.from({ length: n }, () => []);
    for (let i = 0; i < edges.length; i++) {
        const e = edges[i];
        adj[e[0]].push(e[1], e[2], e[3]);
    }
    const dist = new Float64Array(n).fill(Infinity);
    dist[0] = 0;
    const ht = [0];
    const hu = [0];
    const push = (t, u) => {
        let i = ht.length;
        ht.push(t);
        hu.push(u);
        while (i > 0) {
            const p = (i - 1) >> 1;
            if (ht[p] <= t) break;
            ht[i] = ht[p];
            hu[i] = hu[p];
            i = p;
        }
        ht[i] = t;
        hu[i] = u;
    };
    const pop = () => {
        const size = ht.length - 1;
        const lastT = ht.pop();
        const lastU = hu.pop();
        if (size === 0) return;
        let i = 0;
        while (true) {
            const l = (i << 1) + 1;
            if (l >= size) break;
            let best = l;
            const r = l + 1;
            if (r < size && ht[r] < ht[l]) best = r;
            if (lastT <= ht[best]) break;
            ht[i] = ht[best];
            hu[i] = hu[best];
            i = best;
        }
        ht[i] = lastT;
        hu[i] = lastU;
    };
    while (ht.length > 0) {
        const t = ht[0];
        const u = hu[0];
        pop();
        if (t > dist[u]) continue;
        if (u === n - 1) return t;
        const list = adj[u];
        for (let i = 0; i < list.length; i += 3) {
            const v = list[i];
            const s = list[i + 1];
            const e = list[i + 2];
            if (t > e) continue;
            const nt = (t < s ? s : t) + 1;
            if (nt < dist[v]) {
                dist[v] = nt;
                push(nt, v);
            }
        }
    }
    return -1;
};
