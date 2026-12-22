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

function nextStr() {
    while (pos < len && data[pos] <= 32) pos++;
    const start = pos;
    while (pos < len && data[pos] > 32) pos++;
    return data.toString('utf8', start, pos);
}

const NEG_INF = '-1000000000000000000';

function solve() {
    const t = nextInt();
    const out = [];
    for (let tc = 0; tc < t; tc++) {
        const n = nextInt();
        const k = nextInt();
        const s = nextStr();
        const a = new Array(n);
        let firstZero = -1;
        for (let i = 0; i < n; i++) {
            a[i] = nextInt();
            if (firstZero === -1 && s.charCodeAt(i) === 48) {
                firstZero = i;
            }
        }
        let maxFixed = -1e18;
        let cur = 0;
        let hasOne = false;
        for (let i = 0; i < n; i++) {
            if (s.charCodeAt(i) === 48) {
                cur = 0;
                continue;
            }
            hasOne = true;
            cur += a[i];
            if (cur > maxFixed) maxFixed = cur;
            if (cur < 0) cur = 0;
        }
        if (hasOne && maxFixed > k) {
            out.push('No');
            continue;
        }
        if (firstZero === -1) {
            if (maxFixed === k) {
                out.push('Yes');
                out.push(a.join(' '));
            } else {
                out.push('No');
            }
            continue;
        }
        let bestL = 0;
        let sum = 0;
        for (let i = firstZero - 1; i >= 0; i--) {
            if (s.charCodeAt(i) === 48) break;
            sum += a[i];
            if (sum > bestL) bestL = sum;
        }
        let bestR = 0;
        sum = 0;
        for (let i = firstZero + 1; i < n; i++) {
            if (s.charCodeAt(i) === 48) break;
            sum += a[i];
            if (sum > bestR) bestR = sum;
        }
        const res = new Array(n);
        for (let i = 0; i < n; i++) {
            if (s.charCodeAt(i) === 48) {
                res[i] = i === firstZero ? (k - bestL - bestR) : NEG_INF;
            } else {
                res[i] = a[i];
            }
        }
        out.push('Yes');
        out.push(res.join(' '));
    }
    process.stdout.write(out.join('\n') + '\n');
}

solve();
