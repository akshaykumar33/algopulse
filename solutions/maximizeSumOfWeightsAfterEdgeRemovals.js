var maximizeSumOfWeights = function(edges, k) {
    const n = edges.length + 1;
    const head = new Int32Array(n).fill(-1);
    const to = new Int32Array(2 * (n - 1));
    const wt = new Int32Array(2 * (n - 1));
    const nxt = new Int32Array(2 * (n - 1));
    let ptr = 0;

    for (let i = 0; i < edges.length; i++) {
        const u = edges[i][0];
        const v = edges[i][1];
        const w = edges[i][2];
        to[ptr] = v;
        wt[ptr] = w;
        nxt[ptr] = head[u];
        head[u] = ptr++;
        to[ptr] = u;
        wt[ptr] = w;
        nxt[ptr] = head[v];
        head[v] = ptr++;
    }

    const parent = new Int32Array(n).fill(-1);
    const order = new Int32Array(n);
    let len = 0;
    order[len++] = 0;
    for (let i = 0; i < len; i++) {
        const u = order[i];
        for (let e = head[u]; e !== -1; e = nxt[e]) {
            const v = to[e];
            if (v !== parent[u]) {
                parent[v] = u;
                order[len++] = v;
            }
        }
    }

    const dp0 = new Float64Array(n);
    const dp1 = new Float64Array(n);
    const gains = [];

    for (let i = n - 1; i >= 0; i--) {
        const u = order[i];
        let base = 0;
        gains.length = 0;
        for (let e = head[u]; e !== -1; e = nxt[e]) {
            const v = to[e];
            if (v === parent[u]) continue;
            base += dp0[v];
            const g = dp1[v] + wt[e] - dp0[v];
            if (g > 0) gains.push(g);
        }
        gains.sort((a, b) => b - a);
        let sum0 = base;
        let sum1 = base;
        const lim0 = gains.length < k ? gains.length : k;
        const lim1 = gains.length < k - 1 ? gains.length : k - 1;
        for (let j = 0; j < lim0; j++) sum0 += gains[j];
        for (let j = 0; j < lim1; j++) sum1 += gains[j];
        dp0[u] = sum0;
        dp1[u] = sum1;
    }

    return dp0[0];
};
