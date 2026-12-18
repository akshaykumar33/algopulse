var magnificentSets = function(n, edges) {
    const adj = Array.from({ length: n + 1 }, () => []);
    for (const [u, v] of edges) {
        adj[u].push(v);
        adj[v].push(u);
    }
    const color = new Int32Array(n + 1).fill(-1);
    const comps = [];
    for (let i = 1; i <= n; i++) {
        if (color[i] !== -1) continue;
        const comp = [i];
        color[i] = 0;
        let head = 0;
        while (head < comp.length) {
            const u = comp[head++];
            for (const v of adj[u]) {
                if (color[v] === -1) {
                    color[v] = color[u] ^ 1;
                    comp.push(v);
                } else if (color[v] === color[u]) {
                    return -1;
                }
            }
        }
        comps.push(comp);
    }
    const dist = new Int32Array(n + 1);
    let ans = 0;
    for (const comp of comps) {
        let best = 0;
        for (const start of comp) {
            for (const u of comp) dist[u] = -1;
            dist[start] = 1;
            const q = [start];
            let head = 0, mx = 1;
            while (head < q.length) {
                const u = q[head++];
                if (dist[u] > mx) mx = dist[u];
                for (const v of adj[u]) {
                    if (dist[v] === -1) {
                        dist[v] = dist[u] + 1;
                        q.push(v);
                    }
                }
            }
            if (mx > best) best = mx;
        }
        ans += best;
    }
    return ans;
};
