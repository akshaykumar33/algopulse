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

function readBig() {
    while (pos < len && buf[pos] <= 32) pos++;
    let num = 0n;
    while (pos < len && buf[pos] >= 48 && buf[pos] <= 57) {
        num = num * 10n + BigInt(buf[pos++] - 48);
    }
    return num;
}

function solve() {
    const n = readInt();
    const q = readInt();
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = readInt();
    const b = new Int32Array(n);
    const out = new Array(q);
    for (let qi = 0; qi < q; qi++) {
        let k = readBig();
        let high = 0n;
        let allZero = false;
        b.set(a);
        for (let j = 59; j >= 20; j--) {
            const p = 1n << BigInt(j);
            let need;
            if (allZero) {
                need = BigInt(n) * p;
            } else {
                let sum = 0;
                for (let i = 0; i < n; i++) sum += b[i];
                need = BigInt(n) * p - BigInt(sum);
            }
            if (need <= k) {
                k -= need;
                high |= p;
                allZero = true;
            }
        }
        let low = 0;
        let kn = Number(k);
        if (allZero) {
            for (let j = 19; j >= 0; j--) {
                const bit = 1 << j;
                const need = n * bit;
                if (need <= kn) {
                    kn -= need;
                    low |= bit;
                }
            }
        } else {
            for (let j = 19; j >= 0; j--) {
                const bit = 1 << j;
                const mask = bit - 1;
                let need = 0;
                for (let i = 0; i < n; i++) {
                    const v = b[i];
                    if ((v & bit) === 0) {
                        need += bit - (v & mask);
                        if (need > kn) break;
                    }
                }
                if (need <= kn) {
                    kn -= need;
                    low |= bit;
                    for (let i = 0; i < n; i++) {
                        if ((b[i] & bit) === 0) b[i] = 0;
                    }
                }
            }
        }
        out[qi] = (high + BigInt(low)).toString();
    }
    process.stdout.write(out.join('\n') + '\n');
}

solve();
