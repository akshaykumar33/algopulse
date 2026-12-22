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
        const p = new Int32Array(n + 1);
        for (let i = 1; i <= n; i++) p[i] = nextInt();
        const comp = new Int32Array(n + 1);
        const compSize = new Int32Array(n + 1);
        let cid = 0;
        for (let i = 1; i <= n; i++) {
            if (comp[i] !== 0) continue;
            cid++;
            let cur = i;
            let sz = 0;
            while (comp[cur] === 0) {
                comp[cur] = cid;
                cur = p[cur];
                sz++;
            }
            compSize[cid] = sz;
        }
        const broken = new Uint8Array(cid + 1);
        let ans = 0;
        const res = new Array(n);
        for (let i = 0; i < n; i++) {
            const d = nextInt();
            const c = comp[d];
            if (!broken[c]) {
                broken[c] = 1;
                ans += compSize[c];
            }
            res[i] = ans;
        }
        out.push(res.join(' '));
    }
    process.stdout.write(out.join('\n') + '\n');
}

solve();
