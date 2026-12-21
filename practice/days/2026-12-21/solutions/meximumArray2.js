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
  const q = readInt();
  const inMin = new Uint8Array(n);
  const inMex = new Uint8Array(n);
  for (let i = 0; i < q; i++) {
    const c = readInt();
    const l = readInt() - 1;
    const r = readInt() - 1;
    if (c === 1) {
      for (let j = l; j <= r; j++) inMin[j] = 1;
    } else {
      for (let j = l; j <= r; j++) inMex[j] = 1;
    }
  }
  const ans = new Int32Array(n);
  let cur = 0;
  for (let i = 0; i < n; i++) {
    if (inMin[i] && inMex[i]) {
      ans[i] = k + 1;
    } else if (inMin[i]) {
      ans[i] = k;
    } else if (inMex[i]) {
      ans[i] = cur;
      cur++;
      if (cur === k) cur = 0;
    } else {
      ans[i] = k + 1;
    }
  }
  out.push(ans.join(' '));
}
process.stdout.write(out.join('\n') + '\n');
