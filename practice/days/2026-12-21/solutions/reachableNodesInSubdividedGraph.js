var reachableNodes = function(edges, maxMoves, n) {
    const adj = Array.from({ length: n }, () => []);
    for (let i = 0; i < edges.length; i++) {
        const [u, v, cnt] = edges[i];
        adj[u].push([v, cnt + 1]);
        adj[v].push([u, cnt + 1]);
    }
    const INF = 1e18;
    const dist = new Float64Array(n);
    dist.fill(INF);
    dist[0] = 0;

    const hd = [0];
    const hv = [0];

    const push = (d, v) => {
        hd.push(d);
        hv.push(v);
        let i = hd.length - 1;
        while (i > 0) {
            const p = (i - 1) >> 1;
            if (hd[p] <= hd[i]) break;
            let t = hd[p]; hd[p] = hd[i]; hd[i] = t;
            t = hv[p]; hv[p] = hv[i]; hv[i] = t;
            i = p;
        }
    };

    const pop = () => {
        const d = hd[0];
        const v = hv[0];
        const ld = hd.pop();
        const lv = hv.pop();
        if (hd.length > 0) {
            hd[0] = ld;
            hv[0] = lv;
            let i = 0;
            const len = hd.length;
            while (true) {
                let best = i;
                const l = (i << 1) + 1;
                const r = l + 1;
                if (l < len && hd[l] < hd[best]) best = l;
                if (r < len && hd[r] < hd[best]) best = r;
                if (best === i) break;
                let t = hd[i]; hd[i] = hd[best]; hd[best] = t;
                t = hv[i]; hv[i] = hv[best]; hv[best] = t;
                i = best;
            }
        }
        return [d, v];
    };

    while (hd.length > 0) {
        const [d, u] = pop();
        if (d !== dist[u] || d > maxMoves) continue;
        const list = adj[u];
        for (let i = 0; i < list.length; i++) {
            const v = list[i][0];
            const nd = d + list[i][1];
            if (nd < dist[v] && nd <= maxMoves) {
                dist[v] = nd;
                push(nd, v);
            }
        }
    }

    let ans = 0;
    for (let i = 0; i < n; i++) {
        if (dist[i] <= maxMoves) ans++;
    }
    for (let i = 0; i < edges.length; i++) {
        const [u, v, cnt] = edges[i];
        const a = dist[u] <= maxMoves ? maxMoves - dist[u] : 0;
        const b = dist[v] <= maxMoves ? maxMoves - dist[v] : 0;
        ans += Math.min(cnt, a + b);
    }
    return ans;
};
