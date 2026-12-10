var longestCycle = function(edges) {
    const n = edges.length;
    const vis = new Int32Array(n);
    let time = 1;
    let ans = -1;
    for (let i = 0; i < n; i++) {
        if (vis[i] !== 0) continue;
        const start = time;
        let cur = i;
        while (cur !== -1 && vis[cur] === 0) {
            vis[cur] = time++;
            cur = edges[cur];
        }
        if (cur !== -1 && vis[cur] >= start) {
            const len = time - vis[cur];
            if (len > ans) ans = len;
        }
    }
    return ans;
};
