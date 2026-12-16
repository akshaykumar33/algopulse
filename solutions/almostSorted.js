'use strict';

const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  let ptr = 0;
  if (ptr >= tokens.length || tokens[0] === '') return;
  const t = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    let k = BigInt(tokens[ptr++]);
    if (n <= 60 && k > (1n << BigInt(n - 1))) {
      out.push(-1);
      continue;
    }
    const res = [];
    let cur = 1;
    while (cur <= n) {
      let rem = n - cur;
      let len = 1;
      while (cur + len - 1 < n) {
        const ways = rem - len >= 60 ? (1n << 60n) : (1n << BigInt(rem - len));
        if (k <= ways) break;
        k -= ways;
        len++;
      }
      for (let x = cur + len - 1; x >= cur; x--) res.push(x);
      cur += len;
    }
    out.push(res.join(' '));
  }
  console.log(out.join('\n'));
}

solve();
