var minDays = function(grid) {
    const m = grid.length;
    const n = grid[0].length;
    const total = m * n;
    const vis = new Uint8Array(total);
    const qr = new Int32Array(total);
    const qc = new Int32Array(total);
    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];

    const countIslands = () => {
        vis.fill(0);
        let islands = 0;
        for (let r = 0; r < m; r++) {
            for (let c = 0; c < n; c++) {
                const idx = r * n + c;
                if (grid[r][c] === 1 && vis[idx] === 0) {
                    islands++;
                    if (islands > 1) return islands;
                    let head = 0;
                    let tail = 0;
                    vis[idx] = 1;
                    qr[tail] = r;
                    qc[tail] = c;
                    tail++;
                    while (head < tail) {
                        const cr = qr[head];
                        const cc = qc[head];
                        head++;
                        for (let d = 0; d < 4; d++) {
                            const nr = cr + dirs[d][0];
                            const nc = cc + dirs[d][1];
                            if (nr >= 0 && nr < m && nc >= 0 && nc < n) {
                                const nidx = nr * n + nc;
                                if (grid[nr][nc] === 1 && vis[nidx] === 0) {
                                    vis[nidx] = 1;
                                    qr[tail] = nr;
                                    qc[tail] = nc;
                                    tail++;
                                }
                            }
                        }
                    }
                }
            }
        }
        return islands;
    };

    if (countIslands() !== 1) return 0;

    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            if (grid[r][c] === 1) {
                grid[r][c] = 0;
                const cnt = countIslands();
                grid[r][c] = 1;
                if (cnt !== 1) return 1;
            }
        }
    }

    return 2;
};
