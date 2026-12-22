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
    const seen = new Int32Array(200005);
    let tag = 0;
    for (let tc = 0; tc < t; tc++) {
        const n = nextInt();
        const k = nextInt();
        const a = new Int32Array(n);
        for (let i = 0; i < n; i++) a[i] = nextInt();
        let lo = 0;
        let hi = (n / k) | 0;
        let ans = 0;
        while (lo <= hi) {
            const mid = (lo + hi) >> 1;
            if (mid === 0) {
                ans = 0;
                lo = 1;
                continue;
            }
            tag++;
            let need = mid;
            let segs = 0;
            for (let i = 0; i < n; i++) {
                const v = a[i];
                if (v < mid && seen[v] !== tag) {
                    seen[v] = tag;
                    need--;
                    if (need === 0) {
                        segs++;
                        if (segs >= k) break;
                        tag++;
                        need = mid;
                    }
                }
            }
            if (segs >= k) {
                ans = mid;
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        out.push(ans);
    }
    process.stdout.write(out.join('\n') + '\n');
}

solve();
