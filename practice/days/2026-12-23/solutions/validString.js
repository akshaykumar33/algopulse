'use strict';

const fs = require('fs');

const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  const t = parseInt(data[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = parseInt(data[ptr++], 10);
    const c = parseInt(data[ptr++], 10);
    const s = data[ptr++];
    let first = -1;
    let prev = -1;
    let bad = 0;
    for (let i = 0; i < n; i++) {
      if (s.charCodeAt(i) === 49) {
        if (first === -1) {
          first = i;
        } else {
          if (i - prev - 1 > c) bad++;
        }
        prev = i;
      }
    }
    if (first !== -1 && prev !== first) {
      if (n - prev + first - 1 > c) bad++;
    }
    out.push(bad <= 1 ? 'YES' : 'NO');
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
