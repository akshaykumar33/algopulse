'use strict';

const fs = require('fs');
const buf = fs.readFileSync(0);
let pos = 0;
const len = buf.length;

function nextInt() {
  while (pos < len && buf[pos] <= 32) pos++;
  let v = 0;
  while (pos < len && buf[pos] > 32) {
    v = v * 10 + (buf[pos++] - 48);
  }
  return v;
}

function prefix(x) {
  if (x <= 0) return 0n;
  let sub = 0;
  let p = 1;
  while (p <= x) {
    const step = p * 2;
    sub += p * Math.floor((x + p) / step) + 1;
    p = step;
  }
  const bx = BigInt(x);
  return ((bx * (bx + 1n)) >> 1n) - BigInt(sub);
}

function solve() {
  const T = nextInt();
  const out = new Array(T);
  for (let tc = 0; tc < T; tc++) {
    const l = nextInt();
    const r = nextInt();
    out[tc] = (prefix(r) - prefix(l - 1)).toString();
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
