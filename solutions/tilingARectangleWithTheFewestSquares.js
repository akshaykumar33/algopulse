var tilingRectangle = function(n, m) {
    if (n === m) return 1;
    if (n > m) {
        const tmp = n;
        n = m;
        m = tmp;
    }
    const heights = new Int32Array(m);
    let best = n * m;
    const dfs = (cnt) => {
        if (cnt >= best) return;
        let minH = n;
        let idx = -1;
        for (let i = 0; i < m; i++) {
            if (heights[i] < minH) {
                minH = heights[i];
                idx = i;
            }
        }
        if (idx === -1) {
            best = cnt;
            return;
        }
        let maxW = 0;
        while (idx + maxW < m && heights[idx + maxW] === minH && maxW + 1 <= n - minH) {
            maxW++;
        }
        for (let side = maxW; side >= 1; side--) {
            for (let c = idx; c < idx + side; c++) heights[c] += side;
            dfs(cnt + 1);
            for (let c = idx; c < idx + side; c++) heights[c] -= side;
        }
    };
    dfs(0);
    return best;
};
