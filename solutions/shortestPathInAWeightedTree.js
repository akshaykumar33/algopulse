var treeQueries = function(n, edges, queries) {
    const adj = Array.from({ length: n + 1 }, () => []);
    for (const [u, v, w] of edges) {
        adj[u].push([v, w]);
        adj[v].push([u, w]);
    }
    const tin = new Int32Array(n + 1);
    const tout = new Int32Array(n + 1);
    const parent = new Int32Array(n + 1);
    const edgeW = new Int32Array(n + 1);
    let timer = 0;
    const stack = [[1, 0, 0]];
    while (stack.length > 0) {
        const top = stack[stack.length - 1];
        const u = top[0], p = top[1], state = top[2];
        if (state === 0) {
            tin[u] = ++timer;
            top[2] = 1;
            for (const [v, w] of adj[u]) {
                if (v !== p) {
                    parent[v] = u;
                    edgeW[v] = w;
                    stack.push([v, u, 0]);
                }
            }
        } else {
            tout[u] = timer;
            stack.pop();
        }
    }
    const bit = new Float64Array(n + 2);
    function add(idx, val) {
        for (; idx <= n; idx += idx & -idx) bit[idx] += val;
    }
    function rangeAdd(l, r, val) {
        add(l, val);
        add(r + 1, -val);
    }
    function query(idx) {
        let s = 0;
        for (; idx > 0; idx -= idx & -idx) s += bit[idx];
        return s;
    }
    for (let u = 2; u <= n; u++) {
        rangeAdd(tin[u], tout[u], edgeW[u]);
    }
    const ans = [];
    for (const q of queries) {
        if (q[0] === 1) {
            let u = q[1], v = q[2], nw = q[3];
            const child = parent[v] === u ? v : u;
            const diff = nw - edgeW[child];
            edgeW[child] = nw;
            rangeAdd(tin[child], tout[child], diff);
        } else {
            ans.push(query(tin[q[1]]));
        }
    }
    return ans;
};
