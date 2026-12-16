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
  const n = nextInt();
  const a = new Int32Array(n + 1);
  const p = new Int32Array(n + 1);
  for (let i = 1; i <= n; i++) {
    a[i] = nextInt();
    p[a[i]] = i;
  }
  const isPrime = new Uint8Array(n + 1).fill(1);
  isPrime[0] = isPrime[1] = 0;
  for (let i = 2; i * i <= n; i++) {
    if (isPrime[i]) {
      for (let j = i * i; j <= n; j += i) isPrime[j] = 0;
    }
  }
  const ops = [];
  for (let i = 1; i <= n; i++) {
    while (p[i] > i) {
      let d = p[i] - i + 1;
      while (!isPrime[d]) d--;
      const j = p[i];
      const u = j - d + 1;
      const valU = a[u];
      a[u] = a[j];
      a[j] = valU;
      p[i] = u;
      p[valU] = j;
      ops.push(u + ' ' + j);
    }
  }
  console.log(ops.length + (ops.length ? '\n' + ops.join('\n') : ''));
}

solve();
