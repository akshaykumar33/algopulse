'use strict';
const fs = require('fs');
function solve() {
  const buf = fs.readFileSync(0);
  let pos = 0;
  const len = buf.length;
  function nextInt() {
    while (pos < len && buf[pos] <= 32) pos++;
    let v = 0;
    while (pos < len && buf[pos] > 32) v = v * 10 + (buf[pos++] - 48);
    return v;
  }
  while (pos < len && buf[pos] <= 32) pos++;
  if (pos >= len) return;
  const MAXN = 100005;
  const isPrime = new Uint8Array(MAXN).fill(1);
  isPrime[0] = isPrime[1] = 0;
  for (let i = 2; i * i < MAXN; i++) {
    if (isPrime[i]) for (let j = i * i; j < MAXN; j += i) isPrime[j] = 0;
  }
  const T = nextInt();
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = nextInt();
    let p = n - 1;
    while (p >= 2 && !isPrime[p]) p--;
    out.push(Math.floor((n * p) / 2));
  }
  console.log(out.join('\n'));
}
solve();

