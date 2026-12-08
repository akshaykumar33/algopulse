var countIslands = function(grid, k) {
    const m = grid.length;
    const n = grid[0].length;
    const vis = new Uint8Array(m * n);
    const qr = new Int32Array(m * n);
    const qc = new Int32Array(m * n);
    const dr = [1, -1, 0, 0];
    const dc = [0, 0, 1, -1];
    let ans = 0;
    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            const idx = r * n + c;
            if (grid[r][c] > 0 && !vis[idx]) {
                vis[idx] = 1;
                let head = 0, tail = 0;
                qr[tail] = r;
                qc[tail++] = c;
                let sum = 0;
                while (head < tail) {
                    const cr = qr[head];
                    const cc = qc[head++];
                    sum += grid[cr][cc];
                    for (let d = 0; d < 4; d++) {
                        const nr = cr + dr[d];
                        const nc = cc + dc[d];
                        if (nr >= 0 && nr < m && nc >= 0 && nc < n) {
                            const nIdx = nr * n + nc;
                            if (grid[nr][nc] > 0 && !vis[nIdx]) {
                                vis[nIdx] = 1;
                                qr[tail] = nr;
                                qc[tail++] = nc;
                            }
                        }
                    }
                }
                if (sum % k === 0) ans++;
            }
        }
    }
    return ans;
};
