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

function popcount(x) {
    let c = 0;
    while (x > 0) {
        x &= x - 1;
        c++;
    }
    return c;
}

function solve() {
    const t = nextInt();
    const out = [];
    for (let tc = 0; tc < t; tc++) {
        const n = nextInt();
        const x = nextInt();
        if (n === 1) {
            out.push(x === 0 ? -1 : x);
            continue;
        }
        const pc = popcount(x);
        if (pc >= n) {
            out.push(x);
            continue;
        }
        const rem = n - pc;
        if ((rem & 1) === 0) {
            out.push(x + rem);
        } else if (x >= 2) {
            out.push(x + rem + 1);
        } else {
            out.push(n + 3);
        }
    }
    process.stdout.write(out.join('\n') + '\n');
}

solve();
