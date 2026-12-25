'use strict';

const fs = require('fs');
const buf = fs.readFileSync(0);
let pos = 0;
const len = buf.length;

function readInt() {
    while (pos < len && buf[pos] <= 32) pos++;
    let num = 0;
    while (pos < len && buf[pos] >= 48 && buf[pos] <= 57) {
        num = num * 10 + (buf[pos++] - 48);
    }
    return num;
}

function solve() {
    const t = readInt();
    const out = [];
    for (let tc = 0; tc < t; tc++) {
        const n = readInt();
        const a = new Int32Array(n);
        for (let i = 0; i < n; i++) a[i] = readInt();
        let k = 0;
        for (let i = 0; i + 1 < n; i++) {
            const drop = a[i] - a[i + 1];
            if (drop > k) k = drop;
        }
        if (k === 0) {
            out.push('YES');
            continue;
        }
        let can0 = true;
        let can1 = true;
        for (let i = 0; i + 1 < n && (can0 || can1); i++) {
            const d = a[i + 1] - a[i];
            const n0 = (can0 && d >= 0) || (can1 && d >= k);
            const n1 = (can0 && d + k >= 0) || (can1 && d >= 0);
            can0 = n0;
            can1 = n1;
        }
        out.push(can0 || can1 ? 'YES' : 'NO');
    }
    process.stdout.write(out.join('\n') + '\n');
}

solve();
