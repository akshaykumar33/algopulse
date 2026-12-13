const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

function solve() {
  if (ptr >= tokens.length) return;
  const T = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    const a = tokens[ptr++];
    const b = tokens[ptr++];

    let ok = true;
    const prefB = new Int32Array(n + 1);
    const pArr = new Int32Array(n);
    const qArr = new Int32Array(n);
    let pLen = 0;
    let qLen = 0;

    for (let i = 0; i < n; i++) {
      const ca = a.charCodeAt(i);
      const cb = b.charCodeAt(i);
      if ((ca === 98) !== (cb === 98)) {
        ok = false;
        break;
      }
      prefB[i + 1] = prefB[i] + (ca === 98 ? 1 : 0);
      if (ca === 97 && cb === 99) pArr[pLen++] = i;
      else if (ca === 99 && cb === 97) qArr[qLen++] = i;
    }

    if (!ok || pLen !== qLen) {
      out.push('No');
      continue;
    }

    for (let r = 0; r < pLen; r++) {
      const p = pArr[r];
      const q = qArr[r];
      if (p >= q || prefB[q] - prefB[p + 1] <= 0) {
        ok = false;
        break;
      }
    }
    out.push(ok ? 'Yes' : 'No');
  }
  console.log(out.join('\n'));
}

solve();
