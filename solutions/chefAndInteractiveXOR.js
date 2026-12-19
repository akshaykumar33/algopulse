'use strict';

const fs = require('fs');

const buf = Buffer.alloc(1);
let tokens = [];

function readInt() {
    let s = '';
    while (true) {
        let n = 0;
        try {
            n = fs.readSync(0, buf, 0, 1, null);
        } catch (e) {
            if (e.code === 'EAGAIN') continue;
            throw e;
        }
        if (n === 0) break;
        const c = buf[0];
        if (c <= 32) {
            if (s.length > 0) break;
        } else {
            s += String.fromCharCode(c);
        }
    }
    return s.length > 0 ? Number(s) : null;
}

function writeLine(str) {
    fs.writeSync(1, str + '\n');
}

const MASKS = {
    4: [0, 2, 3],
    5: [1, 2, 4],
    7: [0, 2, 3, 5, 6]
};

function solveBlock(start, len, ans) {
    const q = new Int32Array(len);
    for (let i = 0; i < len; i++) {
        const a = start + i;
        const b = start + ((i + 1) % len);
        const c = start + ((i + 2) % len);
        writeLine('1 ' + a + ' ' + b + ' ' + c);
        const res = readInt();
        if (res === -1 || res === null) process.exit(0);
        q[i] = res;
    }
    const mask = MASKS[len];
    for (let i = 0; i < len; i++) {
        let val = 0;
        for (let j = 0; j < mask.length; j++) {
            val ^= q[(i + mask[j]) % len];
        }
        ans[start + i] = val;
    }
}

function solve() {
    const t = readInt();
    if (t === null) return;
    for (let tc = 0; tc < t; tc++) {
        const n = readInt();
        if (n === null || n === -1) process.exit(0);
        const ans = new Int32Array(n + 1);
        let pos = 1;
        const rem = n % 4;
        let blocks = [];
        if (rem === 0) {
            for (let i = 0; i < n; i += 4) blocks.push(4);
        } else if (rem === 1) {
            const fours = (n - 5) / 4;
            for (let i = 0; i < fours; i++) blocks.push(4);
            blocks.push(5);
        } else if (rem === 2) {
            const fours = (n - 10) / 4;
            for (let i = 0; i < fours; i++) blocks.push(4);
            blocks.push(5);
            blocks.push(5);
        } else {
            const fours = (n - 7) / 4;
            for (let i = 0; i < fours; i++) blocks.push(4);
            blocks.push(7);
        }
        for (let i = 0; i < blocks.length; i++) {
            solveBlock(pos, blocks[i], ans);
            pos += blocks[i];
        }
        const out = ['2'];
        for (let i = 1; i <= n; i++) out.push(String(ans[i]));
        writeLine(out.join(' '));
        const ok = readInt();
        if (ok === -1 || ok === null) process.exit(0);
    }
}

solve();
