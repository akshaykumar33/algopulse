var countSubgraphsForEachDiameter = function(n, edges) {
    const dist = Array.from({ length: n }, () => new Int32Array(n).fill(1e9));
    const adj = new Int32Array(n);
    for (let i = 0; i < n; i++) dist[i][i] = 0;
    for (const [u, v] of edges) {
        dist[u - 1][v - 1] = 1;
        dist[v - 1][u - 1] = 1;
        adj[u - 1] |= 1 << (v - 1);
        adj[v - 1] |= 1 << (u - 1);
    }
    for (let k = 0; k < n; k++) {
        for (let i = 0; i < n; i++) {
            for (let j = 0; j < n; j++) {
                if (dist[i][k] + dist[k][j] < dist[i][j]) {
                    dist[i][j] = dist[i][k] + dist[k][j];
                }
            }
        }
    }
    const ans = new Array(n - 1).fill(0);
    for (let mask = 1; mask < (1 << n); mask++) {
        if ((mask & (mask - 1)) === 0) continue;
        const start = Math.clz32(mask & -mask) ^ 31;
        let vis = 1 << start;
        const q = [start];
        let head = 0;
        while (head < q.length) {
            const u = q[head++];
            let nb = adj[u] & mask & ~vis;
            while (nb) {
                const lsb = nb & -nb;
                const v = Math.clz32(lsb) ^ 31;
                vis |= lsb;
                q.push(v);
                nb ^= lsb;
            }
        }
        if (vis !== mask) continue;
        let maxD = 0;
        for (let i = 0; i < q.length; i++) {
            for (let j = i + 1; j < q.length; j++) {
                if (dist[q[i]][q[j]] > maxD) maxD = dist[q[i]][q[j]];
            }
        }
        if (maxD > 0) ans[maxD - 1]++;
    }
    return ans;
};
