'use strict';

const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function readInt() {
    return Number(data[ptr++]);
}

function solve() {
    const t = readInt();
    const out = [];
    for (let tc = 0; tc < t; tc++) {
        const n = readInt();
        const f = new Int32Array(n + 1);
        let mx = 1;
        for (let i = 1; i <= n; i++) {
            f[i] = readInt();
            if (f[i] > 0) mx = i;
        }
        if (mx > 1 && f[mx] === 1) {
            out.push('-1');
            continue;
        }
        f[1] -= n;
        const p = new Int32Array(n);
        let pos = 0;
        for (let v = 1; v <= n; v++) {
            for (let c = 0; c < f[v]; c++) {
                p[pos++] = v;
            }
        }
        const a = new Int32Array(n);
        a[0] = p[0];
        for (let i = 1; i < n; i++) {
            a[i] = p[i] > p[i - 1] ? p[i] : 1;
        }
        out.push(a.join(' '));
    }
    process.stdout.write(out.join('\n') + '\n');
}

solve();
