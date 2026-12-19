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
        const freq = new Map();
        let mx = 0;
        for (let i = 0; i < 2 * n; i++) {
            const v = tokens[ptr++];
            const c = (freq.get(v) || 0) + 1;
            freq.set(v, c);
            if (c > mx) mx = c;
        }
        const limit = n + ((n + 1) >> 1);
        out.push(mx <= limit ? 'YES' : 'NO');
    }
    process.stdout.write(out.join('\n') + '\n');
}

solve();
