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
  const q = nextInt();
  const dq = new Int32Array(2 * n);
  for (let i = 0; i < n; i++) dq[i] = nextInt();

  let front = dq[0];
  let head = 1;
  let tail = n;
  const ansA = new Int32Array(n);
  const ansB = new Int32Array(n);

  for (let i = 1; i < n; i++) {
    const a = front;
    const b = dq[head++];
    ansA[i] = a;
    ansB[i] = b;
    if (a > b) {
      front = a;
      dq[tail++] = b;
    } else {
      front = b;
      dq[tail++] = a;
    }
  }

  const mod = n - 1;
  const nMod = n % mod;
  const out = [];
  for (let i = 0; i < q; i++) {
    while (ptr < len && buf[ptr] <= 32) ptr++;
    let small = 0;
    let isSmall = true;
    let rem = 0;
    while (ptr < len && buf[ptr] > 32) {
      const d = buf[ptr] - 48;
      rem = (rem * 10 + d) % mod;
      if (isSmall) {
        small = small * 10 + d;
        if (small >= n) isSmall = false;
      }
      ptr++;
    }
    if (isSmall) {
      out.push(ansA[small] + ' ' + ansB[small]);
    } else {
      let idx = rem - nMod;
      if (idx < 0) idx += mod;
      out.push(front + ' ' + dq[head + idx]);
    }
  }

  if (out.length > 0) process.stdout.write(out.join('\n') + '\n');
}

solve();
