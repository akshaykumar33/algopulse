'use strict';

const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function solve() {
    if (!tokens.length || tokens[0] === '') return;
    const t = parseInt(tokens[ptr++], 10);
    const out = [];
    for (let tc = 0; tc < t; tc++) {
        const R = parseInt(tokens[ptr++], 10);
        const C = parseInt(tokens[ptr++], 10);
        const grid = new Array(R);
        const ar = [];
        const ac = [];
        const ad = [];
        for (let r = 0; r < R; r++) {
            const row = tokens[ptr++];
            grid[r] = row;
            for (let c = 0; c < C; c++) {
                const ch = row[c];
                if (ch === 'U') { ar.push(r); ac.push(c); ad.push(0); }
                else if (ch === 'D') { ar.push(r); ac.push(c); ad.push(1); }
                else if (ch === 'L') { ar.push(r); ac.push(c); ad.push(2); }
                else if (ch === 'R') { ar.push(r); ac.push(c); ad.push(3); }
            }
        }
        const dr = [-1, 1, 0, 0];
        const dc = [0, 0, -1, 1];
        const cnt = new Int32Array(R * C);
        const alive = new Uint8Array(ar.length);
        alive.fill(1);
        let rem = ar.length;
        let ans = 0;
        const maxSteps = Math.max(R, C);
        for (let s = 0; s < maxSteps && rem > 1; s++) {
            cnt.fill(0);
            for (let i = 0; i < ar.length; i++) {
                if (!alive[i]) continue;
                const d = ad[i];
                const nr = ar[i] + dr[d];
                const nc = ac[i] + dc[d];
                if (nr < 0 || nr >= R || nc < 0 || nc >= C || grid[nr][nc] === '#') {
                    alive[i] = 0;
                    rem--;
                    continue;
                }
                ar[i] = nr;
                ac[i] = nc;
                cnt[nr * C + nc]++;
            }
            for (let idx = 0; idx < R * C; idx++) {
                const k = cnt[idx];
                if (k >= 2) ans += (k * (k - 1)) >> 1;
            }
        }
        out.push(ans);
    }
    process.stdout.write(out.join('\n') + '\n');
}

solve();
