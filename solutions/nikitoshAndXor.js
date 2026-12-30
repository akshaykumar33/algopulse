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

const MAXB = 29;
const MAXNODES = 400005 * 30;
const ch0 = new Int32Array(MAXNODES);
const ch1 = new Int32Array(MAXNODES);

function solve() {
    const n = readInt();
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = readInt();

    let sz = 1;
    function insert(x) {
        let u = 0;
        for (let b = MAXB; b >= 0; b--) {
            if ((x >>> b) & 1) {
                let v = ch1[u];
                if (v === 0) { v = sz++; ch1[u] = v; }
                u = v;
            } else {
                let v = ch0[u];
                if (v === 0) { v = sz++; ch0[u] = v; }
                u = v;
            }
        }
    }

    function query(x) {
        let u = 0;
        let res = 0;
        for (let b = MAXB; b >= 0; b--) {
            if ((x >>> b) & 1) {
                if (ch0[u] !== 0) { u = ch0[u]; res |= 1 << b; }
                else { u = ch1[u]; }
            } else {
                if (ch1[u] !== 0) { u = ch1[u]; res |= 1 << b; }
                else { u = ch0[u]; }
            }
        }
        return res;
    }

    const prefBest = new Int32Array(n);
    let px = 0;
    let best = 0;
    insert(0);
    for (let i = 0; i < n; i++) {
        px ^= a[i];
        const q = query(px);
        if (q > best) best = q;
        prefBest[i] = best;
        insert(px);
    }

    ch0.fill(0, 0, sz);
    ch1.fill(0, 0, sz);
    sz = 1;
    insert(0);
    px = 0;
    best = 0;
    let ans = 0;
    for (let i = n - 1; i >= 1; i--) {
        px ^= a[i];
        const q = query(px);
        if (q > best) best = q;
        const cand = prefBest[i - 1] + best;
        if (cand > ans) ans = cand;
        insert(px);
    }
    process.stdout.write(ans + '\n');
}

solve();
