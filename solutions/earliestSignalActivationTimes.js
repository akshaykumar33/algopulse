var earliestActivationTimes = function(n, edges, requiredSignals) {
    const edgeMap = new Map();
    for (let i = 0; i < edges.length; i++) {
        const u = edges[i][0];
        const v = edges[i][1];
        const d = edges[i][2];
        const key = u * n + v;
        const prev = edgeMap.get(key);
        if (prev === undefined || d < prev) edgeMap.set(key, d);
    }
    const adj = Array.from({ length: n }, () => []);
    for (const [key, d] of edgeMap.entries()) {
        const u = Math.floor(key / n);
        const v = key % n;
        adj[u].push(v, d);
    }
    const rem = Int32Array.from(requiredSignals);
    const ans = new Array(n).fill(-1);
    ans[0] = 0;
    const hT = [];
    const hU = [];
    function push(t, u) {
        hT.push(t);
        hU.push(u);
        let i = hT.length - 1;
        while (i > 0) {
            const p = (i - 1) >> 1;
            if (hT[p] <= hT[i]) break;
            let tmp = hT[p]; hT[p] = hT[i]; hT[i] = tmp;
            tmp = hU[p]; hU[p] = hU[i]; hU[i] = tmp;
            i = p;
        }
    }
    function pop() {
        const t = hT[0], u = hU[0];
        const lt = hT.pop(), lu = hU.pop();
        if (hT.length > 0) {
            hT[0] = lt;
            hU[0] = lu;
            let i = 0, len = hT.length;
            while (true) {
                let b = i;
                const l = (i << 1) + 1, r = l + 1;
                if (l < len && hT[l] < hT[b]) b = l;
                if (r < len && hT[r] < hT[b]) b = r;
                if (b === i) break;
                let tmp = hT[i]; hT[i] = hT[b]; hT[b] = tmp;
                tmp = hU[i]; hU[i] = hU[b]; hU[b] = tmp;
                i = b;
            }
        }
        return [t, u];
    }
    function activate(u, t) {
        const list = adj[u];
        for (let i = 0; i < list.length; i += 2) {
            const v = list[i];
            const d = list[i + 1];
            if (ans[v] === -1) push(t + d, v);
        }
    }
    activate(0, 0);
    for (let i = 1; i < n; i++) {
        if (rem[i] <= 0 && ans[i] === -1) {
            ans[i] = 0;
            activate(i, 0);
        }
    }
    while (hT.length > 0) {
        const [t, u] = pop();
        if (ans[u] !== -1) continue;
        rem[u]--;
        if (rem[u] <= 0) {
            ans[u] = t;
            activate(u, t);
        }
    }
    return ans;
};
