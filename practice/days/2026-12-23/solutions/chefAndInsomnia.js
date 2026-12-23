'use strict';

const fs = require('fs');

const buf = fs.readFileSync(0);
let pos = 0;
const len = buf.length;

function nextInt() {
  while (pos < len && buf[pos] <= 32) pos++;
  let num = 0;
  while (pos < len && buf[pos] > 32) {
    num = num * 10 + (buf[pos++] - 48);
  }
  return num;
}

function solve() {
  const n = nextInt();
  const k = nextInt();
  const a = new Int32Array(n + 1);
  let maxA = 0;
  for (let i = 1; i <= n; i++) {
    const v = nextInt();
    a[i] = v;
    if (v > maxA) maxA = v;
  }

  const last = new Int32Array(maxA + 1);
  const lastDiv = new Int32Array(maxA + 1);
  let maxL = 0;
  let ans = 0;

  for (let r = 1; r <= n; r++) {
    const y = a[r];
    if (y > k) {
      if (lastDiv[y] > maxL) maxL = lastDiv[y];
      if (last[k] > maxL) maxL = last[k];
    }
    ans += r - maxL;
    last[y] = r;
    if (y > k) {
      const diff = y - k;
      for (let d = 1; d * d <= diff; d++) {
        if (diff % d === 0) {
          if (d > k) lastDiv[d] = r;
          const q = (diff / d) | 0;
          if (q > k) lastDiv[q] = r;
        }
      }
    }
  }

  process.stdout.write(ans + '\n');
}

solve();
