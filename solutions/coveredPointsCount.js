'use strict';

const fs = require('fs');

function solve() {
  const buf = fs.readFileSync(0);
  let pos = 0;
  const len = buf.length;
  function nextBig() {
    while (pos < len && buf[pos] <= 32) pos++;
    let v = 0n;
    while (pos < len && buf[pos] > 32) {
      v = v * 10n + BigInt(buf[pos++] - 48);
    }
    return v;
  }
  while (pos < len && buf[pos] <= 32) pos++;
  if (pos >= len) return;
  const n = Number(nextBig());
  const ev = new BigInt64Array(2 * n);
  for (let i = 0; i < n; i++) {
    const l = nextBig();
    const r = nextBig();
    ev[2 * i] = l << 1n;
    ev[2 * i + 1] = ((r + 1n) << 1n) | 1n;
  }
  ev.sort();
  const ans = new BigInt64Array(n + 1);
  let active = 0;
  let prevX = ev[0] >> 1n;
  let i = 0;
  const m = 2 * n;
  while (i < m) {
    const curX = ev[i] >> 1n;
    if (active > 0 && curX > prevX) {
      ans[active] += curX - prevX;
    }
    while (i < m && (ev[i] >> 1n) === curX) {
      if ((ev[i] & 1n) === 0n) active++;
      else active--;
      i++;
    }
    prevX = curX;
  }
  const out = new Array(n);
  for (let k = 1; k <= n; k++) out[k - 1] = ans[k].toString();
  console.log(out.join(' '));
}

solve();
