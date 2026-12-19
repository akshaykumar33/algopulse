var canMouseWin = function(grid, catJump, mouseJump) {
    const m = grid.length, n = grid[0].length;
    const N = m * n;
    let m0 = 0, c0 = 0, food = 0;
    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            const ch = grid[r][c];
            if (ch === 'M') m0 = r * n + c;
            else if (ch === 'C') c0 = r * n + c;
            else if (ch === 'F') food = r * n + c;
        }
    }
    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    function getMoves(pos, jump) {
        const r = (pos / n) | 0, c = pos % n;
        const res = [pos];
        for (const [dr, dc] of dirs) {
            for (let s = 1; s <= jump; s++) {
                const nr = r + dr * s, nc = c + dc * s;
                if (nr < 0 || nr >= m || nc < 0 || nc >= n || grid[nr][nc] === '#') break;
                res.push(nr * n + nc);
            }
        }
        return res;
    }
    const mMoves = Array.from({ length: N }, (_, i) => getMoves(i, mouseJump));
    const cMoves = Array.from({ length: N }, (_, i) => getMoves(i, catJump));
    const total = N * N * 2;
    const res = new Int8Array(total);
    const deg = new Int16Array(total);
    const q = [];
    const enc = (mp, cp, t) => ((mp * N) + cp) * 2 + t;
    for (let mp = 0; mp < N; mp++) {
        if (grid[(mp / n) | 0][mp % n] === '#') continue;
        for (let cp = 0; cp < N; cp++) {
            if (grid[(cp / n) | 0][cp % n] === '#') continue;
            deg[enc(mp, cp, 0)] = mMoves[mp].length;
            deg[enc(mp, cp, 1)] = cMoves[cp].length;
        }
    }
    for (let pos = 0; pos < N; pos++) {
        if (grid[(pos / n) | 0][pos % n] === '#') continue;
        if (pos === food) continue;
        for (let t = 0; t < 2; t++) {
            const s1 = enc(pos, pos, t);
            res[s1] = 2; q.push(s1);
            const s2 = enc(food, pos, t);
            res[s2] = 1; q.push(s2);
            const s3 = enc(pos, food, t);
            res[s3] = 2; q.push(s3);
        }
    }
    let head = 0;
    while (head < q.length) {
        const cur = q[head++];
        const color = res[cur];
        const t = cur & 1;
        const rem = cur >> 1;
        const cp = rem % N;
        const mp = (rem / N) | 0;
        const pt = t ^ 1;
        if (pt === 0) {
            for (const pmp of mMoves[mp]) {
                const ps = enc(pmp, cp, 0);
                if (res[ps] !== 0) continue;
                if (color === 1) { res[ps] = 1; q.push(ps); }
                else if (--deg[ps] === 0) { res[ps] = 2; q.push(ps); }
            }
        } else {
            for (const pcp of cMoves[cp]) {
                const ps = enc(mp, pcp, 1);
                if (res[ps] !== 0) continue;
                if (color === 2) { res[ps] = 2; q.push(ps); }
                else if (--deg[ps] === 0) { res[ps] = 1; q.push(ps); }
            }
        }
    }
    return res[enc(m0, c0, 0)] === 1;
};
