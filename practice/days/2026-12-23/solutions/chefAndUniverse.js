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

function calc(x, y, z, a, b, c, k3) {
  const rx = x - k3;
  const ry = y - k3;
  const rz = z - k3;
  const sum = rx + ry + rz;
  const k2a = rx + ry;
  const k2b = sum >> 1;
  const k2 = k2a < k2b ? k2a : k2b;
  return k3 * c + k2 * b + (sum - 2 * k2) * a;
}

function solve() {
  const t = nextInt();
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    let x = nextInt();
    let y = nextInt();
    let z = nextInt();
    const a = nextInt();
    const b = nextInt();
    const c = nextInt();

    if (x > y) { const tmp = x; x = y; y = tmp; }
    if (y > z) { const tmp = y; y = z; z = tmp; }
    if (x > y) { const tmp = x; x = y; y = tmp; }

    let ans = x * c + (y - x) * a + (z - x) * a;
    if (2 * a <= b) {
      const alt = (x + y + z) * a;
      if (alt < ans) ans = alt;
      out.push(ans);
      continue;
    }

    const bp = x + y - z;
    const cands = [0, 1, x - 1, x, bp - 1, bp, bp + 1];
    ans = 1e18;
    for (let i = 0; i < 7; i++) {
      let k3 = cands[i];
      if (k3 < 0) k3 = 0;
      else if (k3 > x) k3 = x;
      const val = calc(x, y, z, a, b, c, k3);
      if (val < ans) ans = val;
    }
    out.push(ans);
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
