var minimumThreshold = function(n, edges, source, target, k) {
    if (source === target) return 0;
    const m = edges.length;
    const adj = Array.from({ length: n }, () => []);
    const ws = new Int32Array(m + 1);
    ws[0] = 0;
    for (let i = 0; i < m; i++) {
        const u = edges[i][0];
        const v = edges[i][1];
        const w = edges[i][2];
        adj[u].push(v, w);
        adj[v].push(u, w);
        ws[i + 1] = w;
    }
    ws.sort();
    const cand = [ws[0]];
    for (let i = 1; i <= m; i++) {
        if (ws[i] !== ws[i - 1]) cand.push(ws[i]);
    }
    const INF = 1e9;
    const dist = new Int32Array(n);
    const dqSize = 2 * m + 4;
    const dq = new Int32Array(dqSize);
    const can = (thr) => {
        dist.fill(INF);
        let head = m + 2;
        let tail = m + 2;
        dist[source] = 0;
        dq[tail++] = source;
        while (head < tail) {
            const u = dq[head++];
            const du = dist[u];
            if (du > k) continue;
            if (u === target) return true;
            const nbrs = adj[u];
            for (let i = 0; i < nbrs.length; i += 2) {
                const v = nbrs[i];
                const cost = nbrs[i + 1] > thr ? 1 : 0;
                const nd = du + cost;
                if (nd < dist[v] && nd <= k) {
                    dist[v] = nd;
                    if (cost === 0) dq[--head] = v;
                    else dq[tail++] = v;
                }
            }
        }
        return false;
    };
    if (!can(cand[cand.length - 1])) return -1;
    let lo = 0;
    let hi = cand.length - 1;
    let ans = cand[hi];
    while (lo <= hi) {
        const mid = (lo + hi) >> 1;
        if (can(cand[mid])) {
            ans = cand[mid];
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    return ans;
};
