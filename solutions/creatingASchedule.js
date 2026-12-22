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
        const m = nextInt();
        const a = new Int32Array(m);
        for (let i = 0; i < m; i++) a[i] = nextInt();
        a.sort();
        const pairs = n >> 1;
        for (let p = 0; p < pairs; p++) {
            const lo = a[p];
            const hi = a[m - 1 - p];
            out.push(`${lo} ${hi} ${lo} ${hi} ${lo} ${hi}`);
            out.push(`${hi} ${lo} ${hi} ${lo} ${hi} ${lo}`);
        }
        if (n & 1) {
            const lo = a[pairs];
            const hi = a[m - 1 - pairs];
            out.push(`${lo} ${hi} ${lo} ${hi} ${lo} ${hi}`);
        }
    }
    process.stdout.write(out.join('\n') + '\n');
}

solve();
