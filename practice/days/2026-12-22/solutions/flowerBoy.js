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
        const n = nextInt();
        const m = nextInt();
        const a = new Int32Array(n);
        const b = new Int32Array(m);
        for (let i = 0; i < n; i++) a[i] = nextInt();
        for (let i = 0; i < m; i++) b[i] = nextInt();
        const pref = new Int32Array(m + 1);
        pref.fill(n + 1);
        pref[0] = 0;
        let ptr = 0;
        for (let i = 0; i < m; i++) {
            while (ptr < n && a[ptr] < b[i]) ptr++;
            if (ptr < n) {
                ptr++;
                pref[i + 1] = ptr;
            } else {
                break;
            }
        }
        if (pref[m] <= n) {
            out.push('0');
            continue;
        }
        const suff = new Int32Array(m + 1);
        suff.fill(-1);
        suff[m] = n;
        ptr = n - 1;
        for (let i = m - 1; i >= 0; i--) {
            while (ptr >= 0 && a[ptr] < b[i]) ptr--;
            if (ptr >= 0) {
                suff[i] = ptr;
                ptr--;
            } else {
                break;
            }
        }
        let ans = 2000000000;
        for (let i = 0; i < m; i++) {
            if (pref[i] <= suff[i + 1]) {
                if (b[i] < ans) ans = b[i];
            }
        }
        out.push(ans === 2000000000 ? -1 : ans);
    }
    process.stdout.write(out.join('\n') + '\n');
}

solve();
