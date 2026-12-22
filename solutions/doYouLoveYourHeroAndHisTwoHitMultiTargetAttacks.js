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
        let k = nextInt();
        const pts = [];
        let curX = 0;
        let curY = 0;
        while (k > 0) {
            let c = 1;
            while ((c + 1) * c / 2 <= k) c++;
            for (let i = 0; i < c; i++) {
                pts.push(`${curX + i} ${curY}`);
            }
            curX += c;
            curY += 1;
            k -= c * (c - 1) / 2;
        }
        out.push(pts.length);
        for (let i = 0; i < pts.length; i++) out.push(pts[i]);
    }
    process.stdout.write(out.join('\n') + '\n');
}

solve();
