'use strict';

const fs = require('fs');

function solve() {
    const buf = fs.readFileSync(0);
    const len = buf.length;
    let pos = 0;
    function nextInt() {
        while (pos < len && buf[pos] <= 32) pos++;
        let neg = false;
        if (pos < len && buf[pos] === 45) {
            neg = true;
            pos++;
        }
        let v = 0;
        while (pos < len && buf[pos] > 32) {
            v = v * 10 + (buf[pos++] - 48);
        }
        return neg ? -v : v;
    }
    while (pos < len && buf[pos] <= 32) pos++;
    if (pos >= len) return;
    const T = nextInt();
    const out = [];
    for (let t = 0; t < T; t++) {
        const n = nextInt();
        const b = new Int32Array(n);
        const diff = new Int32Array(n + 1);
        for (let i = 0; i < n; i++) {
            const v = nextInt();
            b[i] = v;
            if (v > 0) {
                const l = i - v + 1 < 0 ? 0 : i - v + 1;
                const r = i + v - 1 >= n ? n - 1 : i + v - 1;
                diff[l]++;
                diff[r + 1]--;
            }
        }
        const s = new Uint8Array(n);
        let cur = 0;
        let ones = 0;
        for (let i = 0; i < n; i++) {
            cur += diff[i];
            if (cur === 0) {
                s[i] = 1;
                ones++;
            }
        }
        if (ones === 0) {
            out.push('-1');
            continue;
        }
        const INF = 1000000000;
        const dist = new Int32Array(n);
        let last = -INF;
        for (let i = 0; i < n; i++) {
            if (s[i] === 1) last = i;
            dist[i] = i - last;
        }
        last = INF;
        for (let i = n - 1; i >= 0; i--) {
            if (s[i] === 1) last = i;
            if (last - i < dist[i]) dist[i] = last - i;
        }
        let ok = true;
        for (let i = 0; i < n; i++) {
            if (b[i] !== -1 && dist[i] !== b[i]) {
                ok = false;
                break;
            }
        }
        if (!ok) {
            out.push('-1');
        } else {
            const chars = new Array(n);
            for (let i = 0; i < n; i++) chars[i] = s[i] === 1 ? '1' : '0';
            out.push(chars.join(''));
        }
    }
    process.stdout.write(out.join('\n') + '\n');
}

solve();
