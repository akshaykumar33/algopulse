var Graph = function(n, edges) {
    this.n = n;
    const INF = 1e15;
    const dist = Array.from({ length: n }, () => new Float64Array(n).fill(INF));
    for (let i = 0; i < n; i++) {
        dist[i][i] = 0;
    }
    for (let i = 0; i < edges.length; i++) {
        const u = edges[i][0];
        const v = edges[i][1];
        const w = edges[i][2];
        if (w < dist[u][v]) dist[u][v] = w;
    }
    for (let k = 0; k < n; k++) {
        const dk = dist[k];
        for (let i = 0; i < n; i++) {
            const di = dist[i];
            const dik = di[k];
            if (dik === INF) continue;
            for (let j = 0; j < n; j++) {
                const cand = dik + dk[j];
                if (cand < di[j]) di[j] = cand;
            }
        }
    }
    this.dist = dist;
    this.INF = INF;
};

Graph.prototype.addEdge = function(edge) {
    const u = edge[0];
    const v = edge[1];
    const w = edge[2];
    const dist = this.dist;
    const n = this.n;
    const INF = this.INF;
    if (w >= dist[u][v]) return;
    const dv = dist[v];
    for (let i = 0; i < n; i++) {
        const di = dist[i];
        const diu = di[u];
        if (diu === INF) continue;
        for (let j = 0; j < n; j++) {
            const cand = diu + w + dv[j];
            if (cand < di[j]) di[j] = cand;
        }
    }
};

Graph.prototype.shortestPath = function(node1, node2) {
    const ans = this.dist[node1][node2];
    return ans >= this.INF ? -1 : ans;
};
