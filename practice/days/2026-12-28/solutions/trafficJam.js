'use strict';

const fs = require('fs');
const buf = fs.readFileSync(0);
let pos = 0;
const len = buf.length;

function readInt() {
    while (pos < len && buf[pos] <= 32) pos++;
    let sign = 1;
    if (pos < len && buf[pos] === 45) { sign = -1; pos++; }
    let num = 0;
    while (pos < len && buf[pos] >= 48 && buf[pos] <= 57) {
        num = num * 10 + (buf[pos++] - 48);
    }
    return num * sign;
}

function solve() {
    while (pos < len && buf[pos] <= 32) pos++;
    if (pos >= len) return;
    const t = readInt();
    const out = [];
    for (let tc = 0; tc < t; tc++) {
        const n = readInt();
        const vals = new Float64Array(n);
        const order = new Int32Array(n);
        for (let i = 0; i < n; i++) {
            vals[i] = readInt();
            order[i] = i;
        }
        order.sort((a, b) => {
            const da = vals[a];
            const db = vals[b];
            if (da !== db) return da < db ? -1 : 1;
            return a - b;
        });
        let runs = 1;
        let prev = -1;
        let i = 0;
        while (i < n) {
            const v = vals[order[i]];
            let j = i;
            while (j < n && vals[order[j]] === v) j++;
            if (order[i] > prev) {
                prev = order[j - 1];
            } else {
                runs++;
                let k = i;
                while (k < j && order[k] < prev) k++;
                prev = order[k - 1];
            }
            i = j;
        }
        let moves = 0;
        let cap = 1;
        while (cap < runs) {
            cap <<= 1;
            moves++;
        }
        out.push(moves);
    }
    process.stdout.write(out.join('\n') + '\n');
}

solve();
