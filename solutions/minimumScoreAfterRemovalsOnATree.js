var minimumScore = function(nums, edges) {
    const n = nums.length;
    const adj = Array.from({ length: n }, () => []);
    for (let i = 0; i < edges.length; i++) {
        const u = edges[i][0];
        const v = edges[i][1];
        adj[u].push(v);
        adj[v].push(u);
    }
    const tin = new Int32Array(n);
    const tout = new Int32Array(n);
    const subXor = new Int32Array(n);
    const parent = new Int32Array(n).fill(-1);
    const iter = new Int32Array(n);
    const stack = [0];
    let timer = 0;
    tin[0] = ++timer;
    subXor[0] = nums[0];
    while (stack.length > 0) {
        const u = stack[stack.length - 1];
        if (iter[u] < adj[u].length) {
            const v = adj[u][iter[u]++];
            if (v !== parent[u]) {
                parent[v] = u;
                tin[v] = ++timer;
                subXor[v] = nums[v];
                stack.push(v);
            }
        } else {
            tout[u] = timer;
            if (parent[u] !== -1) {
                subXor[parent[u]] ^= subXor[u];
            }
            stack.pop();
        }
    }
    const total = subXor[0];
    let ans = 2147483647;
    for (let u = 1; u < n; u++) {
        const xu = subXor[u];
        const tuIn = tin[u];
        const tuOut = tout[u];
        for (let v = u + 1; v < n; v++) {
            const xv = subXor[v];
            const tvIn = tin[v];
            const tvOut = tout[v];
            let a, b, c;
            if (tuIn <= tvIn && tvOut <= tuOut) {
                a = xv;
                b = xu ^ xv;
                c = total ^ xu;
            } else if (tvIn <= tuIn && tuOut <= tvOut) {
                a = xu;
                b = xv ^ xu;
                c = total ^ xv;
            } else {
                a = xu;
                b = xv;
                c = total ^ xu ^ xv;
            }
            let hi = a > b ? a : b;
            if (c > hi) hi = c;
            let lo = a < b ? a : b;
            if (c < lo) lo = c;
            const diff = hi - lo;
            if (diff < ans) ans = diff;
        }
    }
    return ans;
};
