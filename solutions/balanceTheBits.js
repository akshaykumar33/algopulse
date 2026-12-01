'use strict';

const fs = require('fs');

function solve() {
  const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  let ptr = 0;
  const t = parseInt(input[ptr++], 10);
  const out = [];

  for (let tc = 0; tc < t; tc++) {
    const n = parseInt(input[ptr++], 10);
    const s = input[ptr++];

    let c1 = 0;
    for (let i = 0; i < n; i++) {
      if (s[i] === '1') c1++;
    }

    if (s[0] !== '1' || s[n - 1] !== '1' || (c1 & 1) === 1) {
      out.push('NO');
      continue;
    }

    const a = new Array(n);
    const b = new Array(n);
    let seen1 = 0;
    let flip = 0;
    const half = c1 >> 1;

    for (let i = 0; i < n; i++) {
      if (s[i] === '1') {
        const ch = seen1 < half ? '(' : ')';
        a[i] = ch;
        b[i] = ch;
        seen1++;
      } else {
        if (flip === 0) {
          a[i] = '(';
          b[i] = ')';
        } else {
          a[i] = ')';
          b[i] = '(';
        }
        flip ^= 1;
      }
    }

    out.push('YES');
    out.push(a.join(''));
    out.push(b.join(''));
  }

  process.stdout.write(out.join('\n') + '\n');
}

solve();
