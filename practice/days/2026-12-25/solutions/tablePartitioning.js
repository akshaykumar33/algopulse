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

function solve() {
    while (pos < len && buf[pos] <= 32) pos++;
    if (pos >= len) return;
    const t = readInt();
    const out = [];
    for (let tc = 0; tc < t; tc++) {
        const n = readInt();
        const m = readInt();
        const adj = new Uint8Array(n * n);
        for (let i = 0; i < m; i++) {
            const u = readInt() - 1;
            const v = readInt() - 1;
            if (u === v || u < 0 || v < 0 || u >= n || v >= n) continue;
            adj[u * n + v] = 1;
            adj[v * n + u] = 1;
        }
        const color = new Int8Array(n);
        color.fill(-1);
        const queue = new Int32Array(n);
        let ok = true;
        for (let s = 0; s < n && ok; s++) {
            if (color[s] !== -1) continue;
            color[s] = 0;
            let head = 0;
            let tail = 0;
            queue[tail++] = s;
            while (head < tail && ok) {
                const u = queue[head++];
                const cu = color[u];
                const nu = cu ^ 1;
                const base = u * n;
                for (let v = 0; v < n; v++) {
                    if (v === u || adj[base + v]) continue;
                    if (color[v] === -1) {
                        color[v] = nu;
                        queue[tail++] = v;
                    } else if (color[v] === cu) {
                        ok = false;
                        break;
                    }
                }
            }
        }
        out.push(ok ? 'YES' : 'NO');
    }
    process.stdout.write(out.join('\n') + '\n');
}

solve();
