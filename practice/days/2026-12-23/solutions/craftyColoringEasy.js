'use strict';

const fs = require('fs');

const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  const t = parseInt(data[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = parseInt(data[ptr++], 10);
    const m = parseInt(data[ptr++], 10);
    const k = parseInt(data[ptr++], 10);
    const s = data[ptr++];
    const len = n < m ? n : m;
    const base = n + m - 2 * len;
    let alice = 0;
    let bob = 0;
    for (let i = 0; i < len; i++) {
      const cells = base + 2 * i + 1;
      if (s.charCodeAt(i % k) === 65) {
        alice += cells;
      } else {
        bob += cells;
      }
    }
    if (alice > bob) out.push('Alice');
    else if (bob > alice) out.push('Bob');
    else out.push('Draw');
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
