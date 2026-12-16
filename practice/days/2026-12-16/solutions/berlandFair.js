'use strict';

const fs = require('fs');

function solve() {
  const buf = fs.readFileSync(0);
  let pos = 0;
  const len = buf.length;
  function nextBig() {
    while (pos < len && buf[pos] <= 32) pos++;
    let v = 0n;
    while (pos < len && buf[pos] > 32) v = v * 10n + BigInt(buf[pos++] - 48);
    return v;
  }
  while (pos < len && buf[pos] <= 32) pos++;
  if (pos >= len) return;
  const n = Number(nextBig());
  let T = nextBig();
  const a = new BigInt64Array(n);
  for (let i = 0; i < n; i++) a[i] = nextBig();
  let ans = 0n;
  while (true) {
    let sum = 0n;
    let cnt = 0n;
    let rem = T;
    for (let i = 0; i < n; i++) {
      if (a[i] <= rem) {
        rem -= a[i];
        sum += a[i];
        cnt += 1n;
      }
    }
    if (cnt === 0n) break;
    const rounds = T / sum;
    ans += rounds * cnt;
    T %= sum;
  }
  console.log(ans.toString());
}

solve();
