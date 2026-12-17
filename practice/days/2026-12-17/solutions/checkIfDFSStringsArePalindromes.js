var findAnswer = function(parent, s) {
    const n = parent.length;
    const adj = Array.from({ length: n }, () => []);
    for (let i = 1; i < n; i++) adj[parent[i]].push(i);
    const tin = new Int32Array(n);
    const tout = new Int32Array(n);
    const chars = [];
    const stack = [[0, 0]];
    while (stack.length > 0) {
        const top = stack[stack.length - 1];
        const u = top[0];
        if (top[1] === 0) {
            tin[u] = chars.length;
            top[1] = 1;
            const ch = adj[u];
            for (let i = ch.length - 1; i >= 0; i--) stack.push([ch[i], 0]);
        } else {
            chars.push(s[u]);
            tout[u] = chars.length - 1;
            stack.pop();
        }
    }
    const t = new Array(2 * n + 3);
    t[0] = '^';
    let idx = 1;
    for (let i = 0; i < n; i++) {
        t[idx++] = '#';
        t[idx++] = chars[i];
    }
    t[idx++] = '#';
    t[idx++] = '$';
    const p = new Int32Array(idx);
    let c = 0, r = 0;
    for (let i = 1; i < idx - 1; i++) {
        const mir = 2 * c - i;
        if (i < r) p[i] = Math.min(r - i, p[mir]);
        while (t[i + 1 + p[i]] === t[i - 1 - p[i]]) p[i]++;
        if (i + p[i] > r) {
            c = i;
            r = i + p[i];
        }
    }
    const ans = new Array(n);
    for (let i = 0; i < n; i++) {
        const l = tin[i], rr = tout[i];
        const center = l + rr + 2;
        ans[i] = p[center] >= rr - l + 1;
    }
    return ans;
};
