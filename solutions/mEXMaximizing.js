'use strict';
const fs = require('fs');

function solve() {
  const buf = fs.readFileSync(0);
  const len = buf.length;
  let pos = 0;
  function nextInt() {
    while (pos < len && buf[pos] <= 32) pos++;
    let res = 0;
    while (pos < len && buf[pos] > 32) {
      res = res * 10 + (buf[pos++] - 48);
    }
    return res;
  }
  const q = nextInt();
  const x = nextInt();
  const cnt = new Int32Array(x);
  const out = new Array(q);
  let mex = 0;
  for (let i = 0; i < q; i++) {
    const y = nextInt();
    cnt[y % x]++;
    while (cnt[mex % x] > ((mex / x) | 0)) {
      mex++;
    }
    out[i] = mex;
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
