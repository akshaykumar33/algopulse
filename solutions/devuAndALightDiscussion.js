'use strict';

const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function readInt() {
    return Number(data[ptr++]);
}

function solve() {
    const t = readInt();
    const out = [];
    for (let tc = 0; tc < t; tc++) {
        const n = readInt();
        if (n <= 6) {
            out.push('-1');
            continue;
        }
        const edges = [
            '1 2',
            '2 3',
            '1 4',
            '4 5',
            '2 6',
            '4 6',
            '6 7'
        ];
        for (let i = 8; i <= n; i++) {
            edges.push('6 ' + i);
        }
        out.push(String(edges.length));
        for (let i = 0; i < edges.length; i++) {
            out.push(edges[i]);
        }
        out.push('1');
    }
    process.stdout.write(out.join('\n') + '\n');
}

solve();
