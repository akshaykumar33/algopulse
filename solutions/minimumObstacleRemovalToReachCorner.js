var minimumObstacles = function(grid) {
    const m = grid.length;
    const n = grid[0].length;
    const total = m * n;
    const target = total - 1;
    const dist = new Int32Array(total).fill(1e9);
    dist[0] = 0;
    let cur = [0];
    let nxt = [];
    let d = 0;
    const dr = [-1, 1, 0, 0];
    const dc = [0, 0, -1, 1];
    while (cur.length > 0) {
        for (let i = 0; i < cur.length; i++) {
            const u = cur[i];
            if (d > dist[u]) continue;
            if (u === target) return d;
            const r = (u / n) | 0;
            const c = u - r * n;
            for (let k = 0; k < 4; k++) {
                const nr = r + dr[k];
                const nc = c + dc[k];
                if (nr >= 0 && nr < m && nc >= 0 && nc < n) {
                    const v = nr * n + nc;
                    const w = grid[nr][nc];
                    if (d + w < dist[v]) {
                        dist[v] = d + w;
                        if (w === 0) cur.push(v);
                        else nxt.push(v);
                    }
                }
            }
        }
        cur = nxt;
        nxt = [];
        d++;
    }
    return dist[target];
};
