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

function checkPrefMid(c, n) {
    let pref = 0;
    let minValid = 1e9;
    for (let i = 0; i < n - 1; i++) {
        pref += c[i];
        if (i >= 1 && pref >= minValid) return true;
        if (pref >= 0 && pref < minValid) minValid = pref;
    }
    return false;
}

function solve() {
    const t = nextInt();
    const out = [];
    for (let tc = 0; tc < t; tc++) {
        const n = nextInt();
        const k = nextInt();
        const c = new Int8Array(n);
        for (let i = 0; i < n; i++) {
            c[i] = nextInt() <= k ? 1 : -1;
        }
        let ok = false;
        let pref = 0;
        let minL = n;
        for (let i = 0; i < n - 2; i++) {
            pref += c[i];
            if (pref >= 0) {
                minL = i;
                break;
            }
        }
        let suff = 0;
        let maxR = -1;
        for (let i = n - 1; i >= 2; i--) {
            suff += c[i];
            if (suff >= 0) {
                maxR = i;
                break;
            }
        }
        if (minL + 1 < maxR) {
            ok = true;
        }
        if (!ok && checkPrefMid(c, n)) {
            ok = true;
        }
        if (!ok) {
            for (let i = 0, j = n - 1; i < j; i++, j--) {
                const tmp = c[i];
                c[i] = c[j];
                c[j] = tmp;
            }
            if (checkPrefMid(c, n)) ok = true;
        }
        out.push(ok ? 'YES' : 'NO');
    }
    process.stdout.write(out.join('\n') + '\n');
}

solve();
