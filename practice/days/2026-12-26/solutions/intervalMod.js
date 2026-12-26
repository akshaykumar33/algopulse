'use strict';

const fs = require('fs');
const buf = fs.readFileSync(0);
let pos = 0;
const len = buf.length;

function readInt() {
    while (pos < len && buf[pos] <= 32) pos++;
    let num = 0;
    while (pos < len && buf[pos] >= 48 && buf[pos] <= 57) {
        num = num * 10 + (buf[pos++] - 48);
    }
    return num;
}

function solve() {
    while (pos < len && buf[pos] <= 32) pos++;
    if (pos >= len) return;
    const t = readInt();
    const out = [];
    for (let tc = 0; tc < t; tc++) {
        const n = readInt();
        const k = readInt();
        const p = readInt();
        const q = readInt();
        let base = 0;
        let sumNeg = 0;
        const posArr = new Float64Array(n);
        const negArr = new Float64Array(n);
        for (let i = 0; i < n; i++) {
            const x = readInt();
            const vp = x % p;
            const vqp = (x % q) % p;
            base += vp;
            const d = vqp - vp;
            if (d < 0) {
                sumNeg += d;
                negArr[i] = -d;
            } else {
                posArr[i] = d;
            }
        }
        let wPos = 0;
        let wNeg = 0;
        for (let i = 0; i < k; i++) {
            wPos += posArr[i];
            wNeg += negArr[i];
        }
        let penalty = Math.min(wPos, wNeg);
        for (let i = k; i < n; i++) {
            wPos += posArr[i] - posArr[i - k];
            wNeg += negArr[i] - negArr[i - k];
            if (wPos < penalty) penalty = wPos;
            if (wNeg < penalty) penalty = wNeg;
        }
        out.push(base + sumNeg + penalty);
    }
    process.stdout.write(out.join('\n') + '\n');
}

solve();
