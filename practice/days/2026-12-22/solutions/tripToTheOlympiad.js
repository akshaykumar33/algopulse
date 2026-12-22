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
        const l = nextInt();
        const r = nextInt();
        const k = 31 - Math.clz32(l ^ r);
        const a = l | ((1 << k) - 1);
        const b = a + 1;
        const c = a > l ? l : r;
        out.push(`${a} ${b} ${c}`);
    }
    process.stdout.write(out.join('\n') + '\n');
}

solve();
