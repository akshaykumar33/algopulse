'use strict';

const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function solve() {
    if (!tokens.length || tokens[0] === '') return;
    const t = parseInt(tokens[ptr++], 10);
    const out = [];
    for (let tc = 0; tc < t; tc++) {
        const n = parseInt(tokens[ptr++], 10);
        const k = parseInt(tokens[ptr++], 10);
        const s = tokens[ptr++];
        const diff = new Uint8Array(n + 1);
        let cur = 0;
        let ans = 0;
        for (let i = 0; i < n; i++) {
            cur ^= diff[i];
            const isRed = s.charCodeAt(i) === 82 ? 1 : 0;
            if ((isRed ^ cur) === 1) {
                ans++;
                cur ^= 1;
                const end = i + k;
                if (end < n) diff[end] ^= 1;
            }
        }
        out.push(ans);
    }
    process.stdout.write(out.join('\n') + '\n');
}

solve();
