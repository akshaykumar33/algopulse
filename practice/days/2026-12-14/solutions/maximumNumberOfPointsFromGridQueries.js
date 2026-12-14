var maxPoints = function(grid, queries) {
    const m = grid.length;
    const n = grid[0].length;
    const mn = m * n;
    const k = queries.length;
    const order = new Int32Array(k);
    for (let i = 0; i < k; i++) order[i] = i;
    order.sort((a, b) => queries[a] - queries[b]);
    const hVal = new Int32Array(mn + 1);
    const hPos = new Int32Array(mn + 1);
    let hSize = 0;
    const push = (val, pos) => {
        let i = ++hSize;
        while (i > 1) {
            const p = i >> 1;
            if (hVal[p] <= val) break;
            hVal[i] = hVal[p];
            hPos[i] = hPos[p];
            i = p;
        }
        hVal[i] = val;
        hPos[i] = pos;
    };
    const popPos = () => {
        const res = hPos[1];
        const val = hVal[hSize];
        const pos = hPos[hSize--];
        if (hSize > 0) {
            let i = 1;
            while ((i << 1) <= hSize) {
                let c = i << 1;
                if (c + 1 <= hSize && hVal[c + 1] < hVal[c]) c++;
                if (val <= hVal[c]) break;
                hVal[i] = hVal[c];
                hPos[i] = hPos[c];
                i = c;
            }
            hVal[i] = val;
            hPos[i] = pos;
        }
        return res;
    };
    const vis = new Uint8Array(mn);
    vis[0] = 1;
    push(grid[0][0], 0);
    let cnt = 0;
    const ans = new Array(k);
    for (let i = 0; i < k; i++) {
        const qi = order[i];
        const limit = queries[qi];
        while (hSize > 0 && hVal[1] < limit) {
            const cur = popPos();
            cnt++;
            const r = (cur / n) | 0;
            const c = cur - r * n;
            if (r > 0 && !vis[cur - n]) {
                vis[cur - n] = 1;
                push(grid[r - 1][c], cur - n);
            }
            if (r + 1 < m && !vis[cur + n]) {
                vis[cur + n] = 1;
                push(grid[r + 1][c], cur + n);
            }
            if (c > 0 && !vis[cur - 1]) {
                vis[cur - 1] = 1;
                push(grid[r][c - 1], cur - 1);
            }
            if (c + 1 < n && !vis[cur + 1]) {
                vis[cur + 1] = 1;
                push(grid[r][c + 1], cur + 1);
            }
        }
        ans[qi] = cnt;
    }
    return ans;
};
