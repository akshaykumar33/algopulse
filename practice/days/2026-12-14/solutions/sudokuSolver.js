var solveSudoku = function(board) {
    const rows = new Int32Array(9);
    const cols = new Int32Array(9);
    const boxes = new Int32Array(9);
    const bc = new Int8Array(512);
    for (let i = 1; i < 512; i++) bc[i] = bc[i >> 1] + (i & 1);
    const er = new Int32Array(81);
    const ec = new Int32Array(81);
    let len = 0;
    for (let r = 0; r < 9; r++) {
        for (let c = 0; c < 9; c++) {
            const ch = board[r][c];
            if (ch === '.') {
                er[len] = r;
                ec[len] = c;
                len++;
            } else {
                const bit = 1 << (ch.charCodeAt(0) - 49);
                const b = ((r / 3) | 0) * 3 + ((c / 3) | 0);
                rows[r] |= bit;
                cols[c] |= bit;
                boxes[b] |= bit;
            }
        }
    }
    const dfs = (idx) => {
        if (idx === len) return true;
        let best = idx;
        let bestCnt = 10;
        let bestAvail = 0;
        for (let i = idx; i < len; i++) {
            const r = er[i];
            const c = ec[i];
            const b = ((r / 3) | 0) * 3 + ((c / 3) | 0);
            const avail = ~(rows[r] | cols[c] | boxes[b]) & 511;
            const cnt = bc[avail];
            if (cnt === 0) return false;
            if (cnt < bestCnt) {
                bestCnt = cnt;
                best = i;
                bestAvail = avail;
                if (cnt === 1) break;
            }
        }
        const tr = er[idx];
        const tc = ec[idx];
        er[idx] = er[best];
        ec[idx] = ec[best];
        er[best] = tr;
        ec[best] = tc;
        const r = er[idx];
        const c = ec[idx];
        const b = ((r / 3) | 0) * 3 + ((c / 3) | 0);
        let avail = bestAvail;
        while (avail !== 0) {
            const bit = avail & -avail;
            avail ^= bit;
            const d = 32 - Math.clz32(bit);
            rows[r] |= bit;
            cols[c] |= bit;
            boxes[b] |= bit;
            board[r][c] = String(d);
            if (dfs(idx + 1)) return true;
            rows[r] ^= bit;
            cols[c] ^= bit;
            boxes[b] ^= bit;
            board[r][c] = '.';
        }
        return false;
    };
    dfs(0);
};
