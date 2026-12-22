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
        nextInt();
        const xs = new Int32Array(n);
        for (let i = 0; i < n; i++) xs[i] = nextInt();
        const mp = new Map();
        for (let i = 0; i < n; i++) {
            const cx = xs[i];
            const r = nextInt();
            const r2 = r * r;
            for (let dx = -r; dx <= r; dx++) {
                const rem = r2 - dx * dx;
                let y = Math.floor(Math.sqrt(rem));
                while ((y + 1) * (y + 1) <= rem) y++;
                while (y * y > rem) y--;
                const key = cx + dx;
                const prev = mp.get(key);
                if (prev === undefined || y > prev) {
                    mp.set(key, y);
                }
            }
        }
        let ans = 0;
        for (const y of mp.values()) {
            ans += 2 * y + 1;
        }
        out.push(ans);
    }
    process.stdout.write(out.join('\n') + '\n');
}

solve();
