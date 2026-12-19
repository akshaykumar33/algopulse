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
        const seen = new Uint8Array(n + 2);
        let maxA = 0;
        for (let i = 0; i < n; i++) {
            const v = nextInt();
            if (v > maxA) maxA = v;
            if (v <= n) seen[v] = 1;
        }
        let m = 0;
        while (seen[m]) m++;
        let ans;
        if (m === 0) {
            ans = n * maxA;
        } else if (maxA > m) {
            ans = n * maxA + (m * (m + 1)) / 2 + (n - m - 1) * m;
        } else {
            ans = n * maxA + ((m - 1) * (m - 2)) / 2 + (n - m + 1) * m;
        }
        out.push(String(ans));
    }
    process.stdout.write(out.join('\n') + '\n');
}

solve();
