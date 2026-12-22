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
        const a = new Array(n + 1);
        for (let i = 1; i <= n; i++) a[i] = nextInt();
        const head = new Int32Array(n + 1);
        head.fill(-1);
        const to = new Int32Array(2 * (n - 1));
        const nxt = new Int32Array(2 * (n - 1));
        let edgeIdx = 0;
        for (let i = 0; i < n - 1; i++) {
            const u = nextInt();
            const v = nextInt();
            to[edgeIdx] = v;
            nxt[edgeIdx] = head[u];
            head[u] = edgeIdx++;
            to[edgeIdx] = u;
            nxt[edgeIdx] = head[v];
            head[v] = edgeIdx++;
        }
        const mx = new Array(n + 1);
        const mn = new Array(n + 1);
        const parent = new Int32Array(n + 1);
        const stk = new Int32Array(n);
        let sp = 0;
        stk[sp++] = 1;
        mx[1] = a[1];
        mn[1] = a[1];
        while (sp > 0) {
            const u = stk[--sp];
            const pu = parent[u];
            const mxu = mx[u];
            const mnu = mn[u];
            for (let e = head[u]; e !== -1; e = nxt[e]) {
                const v = to[e];
                if (v === pu) continue;
                parent[v] = u;
                const av = a[v];
                const c1 = av - mnu;
                const c2 = av - mxu;
                mx[v] = av > c1 ? av : c1;
                mn[v] = av < c2 ? av : c2;
                stk[sp++] = v;
            }
        }
        const res = new Array(n);
        for (let i = 1; i <= n; i++) res[i - 1] = mx[i];
        out.push(res.join(' '));
    }
    process.stdout.write(out.join('\n') + '\n');
}

solve();
