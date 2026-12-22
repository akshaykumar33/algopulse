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
        const xs = new Int32Array(n);
        const ys = new Int32Array(n);
        let minX1 = 2e9, minX2 = 2e9, maxX1 = -2e9, maxX2 = -2e9;
        let minY1 = 2e9, minY2 = 2e9, maxY1 = -2e9, maxY2 = -2e9;
        for (let i = 0; i < n; i++) {
            const x = nextInt();
            const y = nextInt();
            xs[i] = x;
            ys[i] = y;
            if (x < minX1) { minX2 = minX1; minX1 = x; } else if (x < minX2) minX2 = x;
            if (x > maxX1) { maxX2 = maxX1; maxX1 = x; } else if (x > maxX2) maxX2 = x;
            if (y < minY1) { minY2 = minY1; minY1 = y; } else if (y < minY2) minY2 = y;
            if (y > maxY1) { maxY2 = maxY1; maxY1 = y; } else if (y > maxY2) maxY2 = y;
        }
        if (n === 1) {
            out.push('1');
            continue;
        }
        const nb = BigInt(n - 1);
        let ans = BigInt(maxX1 - minX1 + 1) * BigInt(maxY1 - minY1 + 1);
        for (let i = 0; i < n; i++) {
            const x = xs[i];
            const y = ys[i];
            const lx = x === minX1 ? minX2 : minX1;
            const rx = x === maxX1 ? maxX2 : maxX1;
            const ly = y === minY1 ? minY2 : minY1;
            const ry = y === maxY1 ? maxY2 : maxY1;
            const w = BigInt(rx - lx + 1);
            const h = BigInt(ry - ly + 1);
            let area = w * h;
            if (area === nb) {
                const a1 = (w + 1n) * h;
                const a2 = w * (h + 1n);
                area = a1 < a2 ? a1 : a2;
            }
            if (area < ans) ans = area;
        }
        out.push(ans.toString());
    }
    process.stdout.write(out.join('\n') + '\n');
}

solve();
