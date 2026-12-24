'use strict';

const fs = require('fs');
const buf = fs.readFileSync(0);
let pos = 0;
const len = buf.length;

function readInt() {
    while (pos < len && buf[pos] <= 32) pos++;
    let sign = 1;
    if (pos < len && buf[pos] === 45) {
        sign = -1;
        pos++;
    }
    let num = 0;
    while (pos < len && buf[pos] >= 48 && buf[pos] <= 57) {
        num = num * 10 + (buf[pos++] - 48);
    }
    return num * sign;
}

function cross(ax, ay, bx, by, cx, cy) {
    return BigInt(bx - ax) * BigInt(cy - ay) - BigInt(by - ay) * BigInt(cx - ax);
}

const DX = [-1, -1, -1, 0, 0, 1, 1, 1];
const DY = [-1, 0, 1, -1, 1, -1, 0, 1];

function solve() {
    while (pos < len && buf[pos] <= 32) pos++;
    if (pos >= len) return;
    const t = readInt();
    const out = [];
    for (let tc = 0; tc < t; tc++) {
        const n = readInt();
        const xs = new Int32Array(n);
        const ys = new Int32Array(n);
        const groups = [[], [], [], []];
        for (let i = 0; i < n; i++) {
            const x = readInt();
            const y = readInt();
            xs[i] = x;
            ys[i] = y;
            groups[((x & 1) << 1) | (y & 1)].push(i);
        }
        const need = (n / 10) | 0;
        const used = new Set();
        const res = [];
        for (let i = 0; i < n && res.length < need; i++) {
            const prev = i === 0 ? n - 1 : i - 1;
            const next = i === n - 1 ? 0 : i + 1;
            const ax = xs[prev], ay = ys[prev];
            const bx = xs[i], by = ys[i];
            const cx = xs[next], cy = ys[next];
            const orient = cross(ax, ay, bx, by, cx, cy) > 0n ? 1n : -1n;
            for (let d = 0; d < 8 && res.length < need; d++) {
                const px = bx + DX[d];
                const py = by + DY[d];
                if (px > 1000000000 || px < -1000000000 || py > 1000000000 || py < -1000000000) continue;
                const c1 = cross(ax, ay, bx, by, px, py) * orient;
                if (c1 <= 0n) continue;
                const c2 = cross(bx, by, cx, cy, px, py) * orient;
                if (c2 <= 0n) continue;
                const c3 = cross(cx, cy, ax, ay, px, py) * orient;
                if (c3 <= 0n) continue;
                const key = px + ',' + py;
                if (!used.has(key)) {
                    used.add(key);
                    res.push(px + ' ' + py);
                }
            }
        }
        for (let g = 0; g < 4 && res.length < need; g++) {
            const grp = groups[g];
            const gl = grp.length;
            for (let a = 0; a < gl && res.length < need; a++) {
                const i = grp[a];
                const xi = xs[i], yi = ys[i];
                const prev = i === 0 ? n - 1 : i - 1;
                const next = i === n - 1 ? 0 : i + 1;
                for (let b = a + 1; b < gl && res.length < need; b++) {
                    const j = grp[b];
                    if (j === prev || j === next) continue;
                    const mx = (xi + xs[j]) / 2;
                    const my = (yi + ys[j]) / 2;
                    const key = mx + ',' + my;
                    if (!used.has(key)) {
                        used.add(key);
                        res.push(mx + ' ' + my);
                    }
                }
            }
        }
        if (res.length < need) {
            out.push('-1');
        } else {
            for (let i = 0; i < res.length; i++) out.push(res[i]);
        }
    }
    process.stdout.write(out.join('\n') + '\n');
}

solve();
