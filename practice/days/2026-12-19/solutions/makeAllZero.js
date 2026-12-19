'use strict';

const fs = require('fs');

function solve() {
    const buf = fs.readFileSync(0);
    let pos = 0;
    const len = buf.length;
    function nextInt() {
        while (pos < len && buf[pos] <= 32) pos++;
        let v = 0;
        while (pos < len && buf[pos] > 32) v = v * 10 + (buf[pos++] - 48);
        return v;
    }
    while (pos < len && buf[pos] <= 32) pos++;
    if (pos >= len) return;
    const t = nextInt();
    const out = [];
    for (let tc = 0; tc < t; tc++) {
        const n = nextInt();
        const pm = [];
        let cur = Infinity;
        for (let i = 0; i < n; i++) {
            const v = nextInt();
            if (v <= cur) {
                cur = v;
                pm.push(v);
            }
        }
        let ans = n;
        const r = pm.length;
        for (let j = 0; j < r; j++) {
            const cand = pm[j] + n - (r - j);
            if (cand < ans) ans = cand;
        }
        out.push(String(ans));
    }
    process.stdout.write(out.join('\n') + '\n');
}

solve();
