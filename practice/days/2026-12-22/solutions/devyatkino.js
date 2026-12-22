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

function hasSeven(x) {
    while (x > 0) {
        if (x % 10 === 7) return true;
        x = Math.floor(x / 10);
    }
    return false;
}

const rep = [];
let curRep = 9;
for (let i = 0; i < 10; i++) {
    rep.push(curRep);
    curRep = curRep * 10 + 9;
}

function solve() {
    const t = nextInt();
    const out = [];
    for (let tc = 0; tc < t; tc++) {
        const n = nextInt();
        let ans = 9;
        for (let k = 0; k <= 9; k++) {
            let found = false;
            if (k === 0) {
                if (hasSeven(n)) found = true;
            } else {
                for (let i = 0; i < rep.length; i++) {
                    if (hasSeven(n + k * rep[i])) {
                        found = true;
                        break;
                    }
                }
            }
            if (found) {
                ans = k;
                break;
            }
        }
        out.push(ans);
    }
    process.stdout.write(out.join('\n') + '\n');
}

solve();
