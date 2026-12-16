'use strict';

const fs = require('fs');

function extGcd(a, b) {
  let oldR = a, r = b;
  let oldS = 1n, s = 0n;
  while (r !== 0n) {
    const q = oldR / r;
    const nr = oldR - q * r; oldR = r; r = nr;
    const ns = oldS - q * s; oldS = s; s = ns;
  }
  return [oldR, oldS];
}

function crt(a1, m1, a2, m2) {
  const [g, x] = extGcd(m1, m2);
  if ((a2 - a1) % g !== 0n) return -1n;
  const lcm = (m1 / g) * m2;
  const diff = ((a2 - a1) / g) % (m2 / g);
  let k = (x * diff) % (m2 / g);
  if (k < 0n) k += m2 / g;
  return (a1 + m1 * k) % lcm;
}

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
  const n = BigInt(nextInt());
  const m = BigInt(nextInt());
  const k = nextInt();
  const M1 = 2n * n;
  const M2 = 2n * m;
  const out = new Array(k);
  for (let i = 0; i < k; i++) {
    const x = BigInt(nextInt());
    const y = BigInt(nextInt());
    let best = -1n;
    const xs = [x, M1 - x];
    const ys = [y, M2 - y];
    for (let u = 0; u < 2; u++) {
      for (let v = 0; v < 2; v++) {
        const t = crt(xs[u], M1, ys[v], M2);
        if (t !== -1n && (best === -1n || t < best)) best = t;
      }
    }
    out[i] = best === -1n ? '-1' : best.toString();
  }
  console.log(out.join('\n'));
}

solve();
