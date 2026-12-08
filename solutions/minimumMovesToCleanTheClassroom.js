var minMoves = function(classroom, energy) {
    const m = classroom.length;
    const n = classroom[0].length;
    const total = m * n;
    const grid = new Uint8Array(total);
    const lit = new Int8Array(total).fill(-1);
    let start = 0;
    let lCnt = 0;
    for (let r = 0; r < m; r++) {
        const row = classroom[r];
        for (let c = 0; c < n; c++) {
            const p = r * n + c;
            const ch = row.charCodeAt(c);
            grid[p] = ch;
            if (ch === 83) {
                start = p;
            } else if (ch === 76) {
                lit[p] = lCnt++;
            }
        }
    }
    if (lCnt === 0) return 0;
    const full = (1 << lCnt) - 1;
    const best = new Int8Array(total << lCnt).fill(-1);
    best[start << lCnt] = energy;
    let q = [(energy << 19) | start];
    let steps = 0;
    const dr = [-1, 1, 0, 0];
    const dc = [0, 0, -1, 1];
    while (q.length > 0) {
        const nextQ = [];
        for (let i = 0; i < q.length; i++) {
            const s = q[i];
            const pos = s & 511;
            const mask = (s >>> 9) & 1023;
            const e = s >>> 19;
            if (e < best[(pos << lCnt) | mask]) continue;
            const r = (pos / n) | 0;
            const c = pos % n;
            for (let d = 0; d < 4; d++) {
                const nr = r + dr[d];
                const nc = c + dc[d];
                if (nr < 0 || nr >= m || nc < 0 || nc >= n) continue;
                const npos = nr * n + nc;
                const ch = grid[npos];
                if (ch === 88) continue;
                let nmask = mask;
                if (lit[npos] >= 0) {
                    nmask |= 1 << lit[npos];
                    if (nmask === full) return steps + 1;
                }
                const ne = ch === 82 ? energy : e - 1;
                if (ne <= 0) continue;
                const key = (npos << lCnt) | nmask;
                if (ne > best[key]) {
                    best[key] = ne;
                    nextQ.push((ne << 19) | (nmask << 9) | npos);
                }
            }
        }
        q = nextQ;
        steps++;
    }
    return -1;
};
