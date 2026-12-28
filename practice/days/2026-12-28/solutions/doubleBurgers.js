'use strict';

const fs = require('fs');
const buf = fs.readFileSync(0);
let pos = 0;
const len = buf.length;

function readBig() {
    while (pos < len && buf[pos] <= 32) pos++;
    let num = 0n;
    while (pos < len && buf[pos] >= 48 && buf[pos] <= 57) {
        num = num * 10n + BigInt(buf[pos++] - 48);
    }
    return num;
}

function readInt() {
    while (pos < len && buf[pos] <= 32) pos++;
    let num = 0;
    while (pos < len && buf[pos] >= 48 && buf[pos] <= 57) {
        num = num * 10 + (buf[pos++] - 48);
    }
    return num;
}

const cnt16 = new Uint8Array(65536);
const sum16 = new Uint8Array(65536);
for (let m = 1; m < 65536; m++) {
    const prev = m & (m - 1);
    const bit = 31 - Math.clz32(m ^ prev);
    cnt16[m] = cnt16[prev] + 1;
    sum16[m] = sum16[prev] + bit;
}

function solve() {
    while (pos < len && buf[pos] <= 32) pos++;
    if (pos >= len) return;
    const t = readInt();
    const out = new Array(t);
    for (let tc = 0; tc < t; tc++) {
        const x = readBig();
        const y = readBig();
        if (y % x !== 0n) {
            out[tc] = -1;
            continue;
        }
        const d = y / x;
        let lo = Number(d & 0xffffffffn) >>> 0;
        let hi = Number(d >> 32n) >>> 0;
        let ans = -1;
        for (let k = 1; k <= 62; k++) {
            lo = (lo + 1) >>> 0;
            if (lo === 0) hi = (hi + 1) >>> 0;
            if ((lo & 1) !== 0) continue;
            const c0 = lo & 65535;
            const c1 = lo >>> 16;
            const c2 = hi & 65535;
            const c3 = hi >>> 16;
            const cnt = cnt16[c0] + cnt16[c1] + cnt16[c2] + cnt16[c3];
            if (cnt === k) {
                const sb = sum16[c0] + sum16[c1] + 16 * cnt16[c1] + sum16[c2] + 32 * cnt16[c2] + sum16[c3] + 48 * cnt16[c3];
                const cur = sb + k - 1;
                if (ans === -1 || cur < ans) ans = cur;
            }
        }
        out[tc] = ans;
    }
    process.stdout.write(out.join('\n') + '\n');
}

solve();
