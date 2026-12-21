'use strict';

const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function solve() {
    const t = parseInt(data[ptr++], 10);
    const out = [];
    for (let tc = 0; tc < t; tc++) {
        const s = BigInt(data[ptr++]);
        const m = BigInt(data[ptr++]);
        const lb = m & -m;
        if ((s & (lb - 1n)) !== 0n) {
            out.push('-1');
            continue;
        }
        let ans = (s + m - 1n) / m;
        for (let b = 0n; b <= 60n; b++) {
            if (((m >> b) & 1n) === 0n) continue;
            const mask = (1n << b) - 1n;
            const tail = m & mask;
            if (tail === 0n) continue;
            const low = s & mask;
            const need = (low + tail - 1n) / tail;
            if (need > ans) ans = need;
        }
        out.push(ans.toString());
    }
    process.stdout.write(out.join('\n') + '\n');
}

solve();
