var minimumTime = function(n, edges, disappear) {
    const adj = Array.from({ length: n }, () => []);
    for (let i = 0; i < edges.length; i++) {
        const e = edges[i];
        const u = e[0];
        const v = e[1];
        const w = e[2];
        adj[u].push(v, w);
        adj[v].push(u, w);
    }
    const dist = new Int32Array(n);
    dist.fill(-1);
    const hd = [0];
    const hv = [0];
    dist[0] = 0;
    function push(d, v) {
        let i = hd.length;
        hd.push(d);
        hv.push(v);
        while (i > 0) {
            const p = (i - 1) >> 1;
            if (hd[i] < hd[p]) {
                const td = hd[i]; hd[i] = hd[p]; hd[p] = td;
                const tv = hv[i]; hv[i] = hv[p]; hv[p] = tv;
                i = p;
            } else break;
        }
    }
    function pop() {
        const topD = hd[0];
        const topV = hv[0];
        const lastD = hd.pop();
        const lastV = hv.pop();
        const len = hd.length;
        if (len > 0) {
            hd[0] = lastD;
            hv[0] = lastV;
            let i = 0;
            while (true) {
                const l = (i << 1) + 1;
                const r = l + 1;
                let best = i;
                if (l < len && hd[l] < hd[best]) best = l;
                if (r < len && hd[r] < hd[best]) best = r;
                if (best !== i) {
                    const td = hd[i]; hd[i] = hd[best]; hd[best] = td;
                    const tv = hv[i]; hv[i] = hv[best]; hv[best] = tv;
                    i = best;
                } else break;
            }
        }
        return [topD, topV];
    }
    while (hd.length > 0) {
        const cur = pop();
        const d = cur[0];
        const u = cur[1];
        if (d !== dist[u]) continue;
        const list = adj[u];
        for (let i = 0; i < list.length; i += 2) {
            const v = list[i];
            const nd = d + list[i + 1];
            if (nd < disappear[v] && (dist[v] === -1 || nd < dist[v])) {
                dist[v] = nd;
                push(nd, v);
            }
        }
    }
    return Array.from(dist);
};
