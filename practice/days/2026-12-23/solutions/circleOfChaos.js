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

function gcd(a, b) {
  while (b !== 0) {
    const r = a % b;
    a = b;
    b = r;
  }
  return a;
}

function solve() {
  const t = nextInt();
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const m = nextInt();
    let g = 0;
    for (let i = 0; i < m; i++) {
      g = gcd(g, nextInt());
    }
    let best = 1;
    if (g <= n) {
      best = g;
    } else {
      for (let d = 1; d * d <= g; d++) {
        if (g % d === 0) {
          if (d <= n && d > best) best = d;
          const q = (g / d) | 0;
          if (q <= n && q > best) best = q;
        }
      }
    }
    out.push(n - best);
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
