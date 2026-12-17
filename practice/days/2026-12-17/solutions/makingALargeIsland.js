var largestIsland = function(grid) {
    const n = grid.length;
    const comp = Array.from({ length: n }, () => new Int32Array(n));
    const sizes = [0, 0];
    let id = 1;
    let ans = 0;
    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            if (grid[i][j] === 1 && comp[i][j] === 0) {
                id++;
                const q = [i * n + j];
                comp[i][j] = id;
                let head = 0;
                while (head < q.length) {
                    const cur = q[head++];
                    const r = (cur / n) | 0;
                    const c = cur % n;
                    for (const [dr, dc] of dirs) {
                        const nr = r + dr, nc = c + dc;
                        if (nr >= 0 && nr < n && nc >= 0 && nc < n && grid[nr][nc] === 1 && comp[nr][nc] === 0) {
                            comp[nr][nc] = id;
                            q.push(nr * n + nc);
                        }
                    }
                }
                sizes[id] = q.length;
                if (q.length > ans) ans = q.length;
            }
        }
    }
    const seen = new Set();
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            if (grid[i][j] === 0) {
                seen.clear();
                let cur = 1;
                for (const [dr, dc] of dirs) {
                    const nr = i + dr, nc = j + dc;
                    if (nr >= 0 && nr < n && nc >= 0 && nc < n && comp[nr][nc] > 0) {
                        const cid = comp[nr][nc];
                        if (!seen.has(cid)) {
                            seen.add(cid);
                            cur += sizes[cid];
                        }
                    }
                }
                if (cur > ans) ans = cur;
            }
        }
    }
    return ans;
};
