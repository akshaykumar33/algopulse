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
    while (pos < len && buf[pos] <= 32) pos++;
    if (pos >= len) return;
    const t = readInt();
    const out = [];
    for (let tc = 0; tc < t; tc++) {
        const n = readInt();
        const a = new Int32Array(n);
        for (let i = 0; i < n; i++) a[i] = readInt();
        if (a[0] !== n) {
            out.push('NO');
            continue;
        }
        let ok = true;
        let p = n - 1;
        for (let i = 0; i < n; i++) {
            while (p >= 0 && a[p] < i + 1) p--;
            if (p + 1 !== a[i]) {
                ok = false;
                break;
            }
        }
        out.push(ok ? 'YES' : 'NO');
    }
    process.stdout.write(out.join('\n') + '\n');
}

solve();
