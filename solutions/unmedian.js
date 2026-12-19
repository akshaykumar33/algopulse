'use strict';

const fs = require('fs');

function solve() {
    const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
    if (tokens.length === 0 || tokens[0] === '') return;
    let ptr = 0;
    const t = Number(tokens[ptr++]);
    const out = [];
    for (let tc = 0; tc < t; tc++) {
        const n = Number(tokens[ptr++]);
        const a = new Int32Array(n);
        let mn = Infinity;
        let mx = -Infinity;
        let lastMn = -1;
        let lastMx = -1;
        let sorted = true;
        for (let i = 0; i < n; i++) {
            const v = Number(tokens[ptr++]);
            a[i] = v;
            if (i > 0 && v < a[i - 1]) sorted = false;
            if (v <= mn) {
                mn = v;
                lastMn = i;
            }
            if (v >= mx) {
                mx = v;
                lastMx = i;
            }
        }
        if (sorted) {
            out.push('0');
        } else if (lastMn > lastMx) {
            out.push('-1');
        } else {
            const k = n - 2;
            out.push(String(k));
            for (let i = 0; i < k; i++) out.push('1 3');
        }
    }
    process.stdout.write(out.join('\n') + '\n');
}

solve();
