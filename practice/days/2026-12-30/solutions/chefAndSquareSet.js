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

const MAXV = 1000000;
const spf = new Int32Array(MAXV + 1);
for (let i = 2; i <= MAXV; i++) {
    if (spf[i] === 0) {
        spf[i] = i;
        if (i <= 1000) {
            for (let j = i * i; j <= MAXV; j += i) {
                if (spf[j] === 0) spf[j] = i;
            }
        }
    }
}

const oddCnt = new Int32Array(MAXV + 1);
const touched = new Int32Array(MAXV + 1);

function solve() {
    while (pos < len && buf[pos] <= 32) pos++;
    if (pos >= len) return;
    const t = readInt();
    const out = new Array(t);
    for (let tc = 0; tc < t; tc++) {
        const n = readInt();
        let tLen = 0;
        for (let i = 0; i < n; i++) {
            let x = readInt();
            while (x > 1) {
                const p = spf[x];
                let parity = 0;
                while (x % p === 0) {
                    x = (x / p) | 0;
                    parity ^= 1;
                }
                if (parity === 1) {
                    if (oddCnt[p] === 0) touched[tLen++] = p;
                    oddCnt[p]++;
                }
            }
        }
        let ans = 0;
        for (let i = 0; i < tLen; i++) {
            const p = touched[i];
            const c = oddCnt[p];
            ans += c < n - c ? c : n - c;
            oddCnt[p] = 0;
        }
        out[tc] = ans;
    }
    process.stdout.write(out.join('\n') + '\n');
}

solve();
