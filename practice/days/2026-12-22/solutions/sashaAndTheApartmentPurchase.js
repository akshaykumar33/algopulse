'use strict';

const fs = require('fs');

const data = fs.readFileSync(0);
let pos = 0;
const len = data.length;

function nextInt() {
    while (pos < len && data[pos] <= 32) pos++;
    let sign = 1;
    if (data[pos] === 45) {
        sign = -1;
        pos++;
    }
    let val = 0;
    while (pos < len && data[pos] > 32) {
        val = val * 10 + (data[pos++] - 48);
    }
    return val * sign;
}

function solve() {
    const t = nextInt();
    const out = [];
    for (let tc = 0; tc < t; tc++) {
        const n = nextInt();
        const k = nextInt();
        const a = new Int32Array(n);
        for (let i = 0; i < n; i++) a[i] = nextInt();
        a.sort();
        const m = n - k;
        const idx = (m - 1) >> 1;
        const l = a[idx];
        const r = a[n - 1 - idx];
        out.push(r - l + 1);
    }
    process.stdout.write(out.join('\n') + '\n');
}

solve();
