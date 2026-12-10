var shortestPathAllKeys = function(grid) {
    const m = grid.length;
    const n = grid[0].length;
    let sr = 0;
    let sc = 0;
    let keyCount = 0;
    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            const ch = grid[r].charCodeAt(c);
            if (ch === 64) {
                sr = r;
                sc = c;
            } else if (ch >= 97 && ch <= 122) {
                keyCount++;
            }
        }
    }
    const allMask = (1 << keyCount) - 1;
    const strideMask = 1 << keyCount;
    const vis = new Uint8Array(m * n * strideMask);
    const q = new Int32Array(m * n * strideMask);
    const d = new Int32Array(m * n * strideMask);
    let head = 0;
    let tail = 0;
    const startState = (sr * n + sc) * strideMask;
    vis[startState] = 1;
    q[tail] = startState;
    d[tail] = 0;
    tail++;
    const dirs = [-1, 0, 1, 0, -1];
    while (head < tail) {
        const state = q[head];
        const steps = d[head];
        head++;
        const mask = state & allMask;
        const pos = (state - mask) / strideMask;
        const r = Math.floor(pos / n);
        const c = pos % n;
        for (let i = 0; i < 4; i++) {
            const nr = r + dirs[i];
            const nc = c + dirs[i + 1];
            if (nr < 0 || nr >= m || nc < 0 || nc >= n) continue;
            const ch = grid[nr].charCodeAt(nc);
            if (ch === 35) continue;
            if (ch >= 65 && ch <= 90 && (mask & (1 << (ch - 65))) === 0) continue;
            let nmask = mask;
            if (ch >= 97 && ch <= 122) {
                nmask |= 1 << (ch - 97);
                if (nmask === allMask) return steps + 1;
            }
            const nstate = (nr * n + nc) * strideMask + nmask;
            if (vis[nstate] === 0) {
                vis[nstate] = 1;
                q[tail] = nstate;
                d[tail] = steps + 1;
                tail++;
            }
        }
    }
    return -1;
};
