var maximumMinutes = function(grid) {
    const m = grid.length;
    const n = grid[0].length;
    const mn = m * n;
    const INF = 1e9;
    const fireTime = new Int32Array(mn).fill(INF);
    const q = new Int32Array(mn);
    let head = 0;
    let tail = 0;
    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            if (grid[r][c] === 1) {
                const idx = r * n + c;
                fireTime[idx] = 0;
                q[tail++] = idx;
            }
        }
    }
    const dr = [-1, 1, 0, 0];
    const dc = [0, 0, -1, 1];
    while (head < tail) {
        const cur = q[head++];
        const r = (cur / n) | 0;
        const c = cur % n;
        const nt = fireTime[cur] + 1;
        for (let d = 0; d < 4; d++) {
            const nr = r + dr[d];
            const nc = c + dc[d];
            if (nr >= 0 && nr < m && nc >= 0 && nc < n && grid[nr][nc] !== 2) {
                const nxt = nr * n + nc;
                if (fireTime[nxt] === INF) {
                    fireTime[nxt] = nt;
                    q[tail++] = nxt;
                }
            }
        }
    }
    const target = mn - 1;
    const vis = new Int32Array(mn);
    const qt = new Int32Array(mn);
    let mark = 0;
    const canReach = (w) => {
        if (fireTime[0] <= w) return false;
        mark++;
        head = 0;
        tail = 0;
        q[tail] = 0;
        qt[tail] = w;
        tail++;
        vis[0] = mark;
        while (head < tail) {
            const cur = q[head];
            const t = qt[head];
            head++;
            const r = (cur / n) | 0;
            const c = cur % n;
            const nt = t + 1;
            for (let d = 0; d < 4; d++) {
                const nr = r + dr[d];
                const nc = c + dc[d];
                if (nr >= 0 && nr < m && nc >= 0 && nc < n && grid[nr][nc] !== 2) {
                    const nxt = nr * n + nc;
                    if (nxt === target) {
                        if (nt <= fireTime[nxt]) return true;
                        continue;
                    }
                    if (vis[nxt] !== mark && nt < fireTime[nxt]) {
                        vis[nxt] = mark;
                        q[tail] = nxt;
                        qt[tail] = nt;
                        tail++;
                    }
                }
            }
        }
        return false;
    };
    if (canReach(mn)) return 1000000000;
    let lo = 0;
    let hi = mn - 1;
    let ans = -1;
    while (lo <= hi) {
        const mid = (lo + hi) >> 1;
        if (canReach(mid)) {
            ans = mid;
            lo = mid + 1;
        } else {
            hi = mid - 1;
        }
    }
    return ans;
};
