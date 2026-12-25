'use strict';

const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function popcount(x) {
    let c = 0;
    while (x) {
        x &= x - 1;
        c++;
    }
    return c;
}

function solveOne(grid) {
    const row = new Int32Array(9);
    const col = new Int32Array(9);
    const box = new Int32Array(9);
    let d1 = 0;
    let d2 = 0;
    const empties = [];
    for (let r = 0; r < 9; r++) {
        for (let c = 0; c < 9; c++) {
            const v = grid[r * 9 + c];
            if (v === 0) {
                empties.push(r * 9 + c);
            } else {
                const bit = 1 << (v - 1);
                row[r] |= bit;
                col[c] |= bit;
                box[((r / 3) | 0) * 3 + ((c / 3) | 0)] |= bit;
                if (r === c) d1 |= bit;
                if (r + c === 8) d2 |= bit;
            }
        }
    }
    const total = empties.length;
    const FULL = 511;

    function dfs(placed) {
        if (placed === total) return true;
        let bestIdx = -1;
        let bestMask = 0;
        let bestCnt = 10;
        for (let i = placed; i < total; i++) {
            const cell = empties[i];
            const r = (cell / 9) | 0;
            const c = cell % 9;
            const b = ((r / 3) | 0) * 3 + ((c / 3) | 0);
            let used = row[r] | col[c] | box[b];
            if (r === c) used |= d1;
            if (r + c === 8) used |= d2;
            const avail = FULL & ~used;
            const cnt = popcount(avail);
            if (cnt === 0) return false;
            if (cnt < bestCnt) {
                bestCnt = cnt;
                bestIdx = i;
                bestMask = avail;
                if (cnt === 1) break;
            }
        }
        const tmp = empties[placed];
        empties[placed] = empties[bestIdx];
        empties[bestIdx] = tmp;

        const cell = empties[placed];
        const r = (cell / 9) | 0;
        const c = cell % 9;
        const b = ((r / 3) | 0) * 3 + ((c / 3) | 0);
        const onD1 = r === c;
        const onD2 = r + c === 8;

        let mask = bestMask;
        while (mask) {
            const bit = mask & -mask;
            mask ^= bit;
            const d = 32 - Math.clz32(bit);
            grid[cell] = d;
            row[r] |= bit;
            col[c] |= bit;
            box[b] |= bit;
            if (onD1) d1 |= bit;
            if (onD2) d2 |= bit;
            if (dfs(placed + 1)) return true;
            row[r] ^= bit;
            col[c] ^= bit;
            box[b] ^= bit;
            if (onD1) d1 ^= bit;
            if (onD2) d2 ^= bit;
            grid[cell] = 0;
        }

        empties[bestIdx] = empties[placed];
        empties[placed] = tmp;
        return false;
    }

    dfs(0);
}

function main() {
    if (!tokens.length || tokens[0] === '') return;
    const t = parseInt(tokens[ptr++], 10);
    const out = [];
    for (let tc = 0; tc < t; tc++) {
        const grid = new Int8Array(81);
        for (let r = 0; r < 9; r++) {
            const s = tokens[ptr++];
            for (let c = 0; c < 9; c++) {
                const ch = s.charCodeAt(c);
                grid[r * 9 + c] = ch >= 49 && ch <= 57 ? ch - 48 : 0;
            }
        }
        solveOne(grid);
        for (let r = 0; r < 9; r++) {
            let line = '';
            for (let c = 0; c < 9; c++) line += grid[r * 9 + c];
            out.push(line);
        }
        if (tc + 1 < t) out.push('');
    }
    process.stdout.write(out.join('\n') + '\n');
}

main();
