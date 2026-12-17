var trapRainWater = function(heightMap) {
    const m = heightMap.length, n = heightMap[0].length;
    if (m < 3 || n < 3) return 0;
    const vis = Array.from({ length: m }, () => new Uint8Array(n));
    const heap = [];
    function push(h, r, c) {
        heap.push([h, r, c]);
        let i = heap.length - 1;
        while (i > 0) {
            const p = (i - 1) >> 1;
            if (heap[p][0] <= heap[i][0]) break;
            const t = heap[p]; heap[p] = heap[i]; heap[i] = t;
            i = p;
        }
    }
    function pop() {
        const top = heap[0];
        const last = heap.pop();
        if (heap.length > 0) {
            heap[0] = last;
            let i = 0, len = heap.length;
            while (true) {
                let s = i, l = 2 * i + 1, r = 2 * i + 2;
                if (l < len && heap[l][0] < heap[s][0]) s = l;
                if (r < len && heap[r][0] < heap[s][0]) s = r;
                if (s === i) break;
                const t = heap[i]; heap[i] = heap[s]; heap[s] = t;
                i = s;
            }
        }
        return top;
    }
    for (let i = 0; i < m; i++) {
        push(heightMap[i][0], i, 0); vis[i][0] = 1;
        push(heightMap[i][n - 1], i, n - 1); vis[i][n - 1] = 1;
    }
    for (let j = 1; j < n - 1; j++) {
        push(heightMap[0][j], 0, j); vis[0][j] = 1;
        push(heightMap[m - 1][j], m - 1, j); vis[m - 1][j] = 1;
    }
    let ans = 0;
    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    while (heap.length > 0) {
        const [h, r, c] = pop();
        for (const [dr, dc] of dirs) {
            const nr = r + dr, nc = c + dc;
            if (nr >= 0 && nr < m && nc >= 0 && nc < n && !vis[nr][nc]) {
                vis[nr][nc] = 1;
                if (heightMap[nr][nc] < h) ans += h - heightMap[nr][nc];
                push(Math.max(h, heightMap[nr][nc]), nr, nc);
            }
        }
    }
    return ans;
};
