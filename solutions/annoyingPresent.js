'use strict';

const fs = require('fs');

function solve() {
  const buf = fs.readFileSync(0);
  let pos = 0;
  const len = buf.length;
  function nextInt() {
    while (pos < len && buf[pos] <= 32) pos++;
    let sign = 1;
    if (buf[pos] === 45) {
      sign = -1;
      pos++;
    }
    let v = 0;
    while (pos < len && buf[pos] > 32) {
      v = v * 10 + (buf[pos++] - 48);
    }
    return sign * v;
  }
  while (pos < len && buf[pos] <= 32) pos++;
  if (pos >= len) return;
  const n = nextInt();
  const m = nextInt();
  const bn = BigInt(n);
  const maxD = (bn * (bn - 1n)) >> 1n;
  const mid = Math.floor((n + 1) / 2);
  const k1 = BigInt(mid - 1);
  const k2 = BigInt(n - mid);
  const minD = ((k1 * (k1 + 1n)) >> 1n) + ((k2 * (k2 + 1n)) >> 1n);
  let total = 0n;
  for (let i = 0; i < m; i++) {
    const x = nextInt();
    const d = nextInt();
    total += BigInt(x) * bn + BigInt(d) * (d >= 0 ? maxD : minD);
  }
  const q = total / bn;
  const r = total % bn;
  const ans = Number(q) + Number(r) / n;
  console.log(ans.toFixed(15));
}

solve();
