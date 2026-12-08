'use strict';
const fs = require('fs');

function solve() {
  const buf = fs.readFileSync(0);
  const len = buf.length;
  let ptr = 0;
  function nextInt() {
    while (ptr < len && buf[ptr] <= 32) ptr++;
    let v = 0;
    while (ptr < len && buf[ptr] > 32) {
      v = v * 10 + (buf[ptr] - 48);
      ptr++;
    }
    return v;
  }

  const n = nextInt();
  const dp = new Int32Array(n + 1);
  let best = 0;
  for (let i = 0; i < n; i++) {
    const v = nextInt();
    const cur = dp[v - 1] + 1;
    dp[v] = cur;
    if (cur > best) best = cur;
  }
  console.log(n - best);
}

solve();
