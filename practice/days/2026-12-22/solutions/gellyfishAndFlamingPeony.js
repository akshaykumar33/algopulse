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

function gcd(a, b) {
    while (b !== 0) {
        const t = a % b;
        a = b;
        b = t;
    }
    return a;
}

const MAX_A = 5000;
const dist = new Int32Array(MAX_A + 1);
dist.fill(-1);
const q = new Int32Array(MAX_A + 5);
const touched = new Int32Array(MAX_A + 5);
const seen = new Uint8Array(MAX_A + 1);

function solve() {
    const t = nextInt();
    const out = [];
    for (let tc = 0; tc < t; tc++) {
        const n = nextInt();
        const a = new Int32Array(n);
        let g = 0;
        for (let i = 0; i < n; i++) {
            a[i] = nextInt();
            g = gcd(g, a[i]);
        }
        let cnt1 = 0;
        for (let i = 0; i < n; i++) {
            a[i] = (a[i] / g) | 0;
            if (a[i] === 1) cnt1++;
        }
        if (cnt1 > 0) {
            out.push(n - cnt1);
            continue;
        }
        const uniq = [];
        let head = 0;
        let tail = 0;
        let tcnt = 0;
        for (let i = 0; i < n; i++) {
            const v = a[i];
            if (!seen[v]) {
                seen[v] = 1;
                uniq.push(v);
                dist[v] = 0;
                q[tail++] = v;
                touched[tcnt++] = v;
            }
        }
        let found = -1;
        while (head < tail && found === -1) {
            const v = q[head++];
            const dv = dist[v];
            for (let i = 0; i < uniq.length; i++) {
                const nv = gcd(v, uniq[i]);
                if (dist[nv] === -1) {
                    dist[nv] = dv + 1;
                    touched[tcnt++] = nv;
                    if (nv === 1) {
                        found = dv + 1;
                        break;
                    }
                    q[tail++] = nv;
                }
            }
        }
        for (let i = 0; i < tcnt; i++) dist[touched[i]] = -1;
        for (let i = 0; i < uniq.length; i++) seen[uniq[i]] = 0;
        out.push(found + n - 1);
    }
    process.stdout.write(out.join('\n') + '\n');
}

solve();
