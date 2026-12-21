'use strict';

const fs = require('fs');
const data = fs.readFileSync(0, 'utf8');
let pos = 0;
const len = data.length;

function readInt() {
  while (pos < len && data.charCodeAt(pos) <= 32) pos++;
  let res = 0;
  while (pos < len) {
    const c = data.charCodeAt(pos);
    if (c < 48 || c > 57) break;
    res = res * 10 + (c - 48);
    pos++;
  }
  return res;
}

const out = [];
const T = readInt();
for (let tc = 0; tc < T; tc++) {
  const n = readInt();
  const k = readInt();
  const a = new Int32Array(n);
  const seen = new Uint8Array(n + 1);
  for (let i = 0; i < n; i++) {
    const v = readInt();
    a[i] = v;
    seen[v] = 1;
  }
  let x = -1;
  for (let v = 1; v <= n; v++) {
    if (!seen[v]) {
      x = v;
      break;
    }
  }
  const res = new Int32Array(k);
  if (x === -1) {
    for (let i = 0; i < k; i++) res[i] = a[i];
  } else {
    const z = a[n - 1];
    let y = 1;
    while (y === x || y === z) y++;
    const cyc = [x, y, z];
    for (let i = 0; i < k; i++) res[i] = cyc[i % 3];
  }
  out.push(res.join(' '));
}
process.stdout.write(out.join('\n') + '\n');
