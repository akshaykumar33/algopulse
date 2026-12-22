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
        const b = [];
        for (let i = 0; i < n; i++) {
            const v = nextInt();
            if (b.length === 0 || b[b.length - 1] !== v) {
                b.push(v);
            }
        }
        const m = b.length;
        if (m === 1) {
            out.push('1');
            continue;
        }
        let ans = 0;
        for (let i = 0; i < m; i++) {
            const leftOk = i === 0 || b[i] > b[i - 1];
            const rightOk = i === m - 1 || b[i] > b[i + 1];
            if (leftOk && rightOk) ans++;
        }
        out.push(ans);
    }
    process.stdout.write(out.join('\n') + '\n');
}

solve();
