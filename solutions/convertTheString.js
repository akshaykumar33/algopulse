const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(toks[ptr++], 10);
    const a = toks[ptr++];
    const b = toks[ptr++];
    const anchor = new Int32Array(26).fill(-1);
    for (let i = 0; i < n; i++) {
      const ca = a.charCodeAt(i) - 97;
      if (anchor[ca] === -1) anchor[ca] = i;
    }
    let ok = true;
    const groups = Array.from({ length: 26 }, () => []);
    for (let i = 0; i < n; i++) {
      const ca = a.charCodeAt(i) - 97;
      const cb = b.charCodeAt(i) - 97;
      if (ca < cb || anchor[cb] === -1) {
        ok = false;
        break;
      }
      if (ca > cb) groups[cb].push(i);
    }
    if (!ok) {
      out.push('-1');
      continue;
    }
    const ops = [];
    for (let c = 25; c >= 0; c--) {
      if (groups[c].length === 0) continue;
      const idx = groups[c];
      idx.push(anchor[c]);
      ops.push(idx.length + ' ' + idx.join(' '));
    }
    out.push(String(ops.length));
    for (let i = 0; i < ops.length; i++) out.push(ops[i]);
  }
  console.log(out.join('\n'));
}

solve();
