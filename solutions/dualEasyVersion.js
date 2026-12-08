const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(toks[ptr++], 10);
    const a = new Int32Array(n);
    let maxIdx = 0;
    let minIdx = 0;
    for (let i = 0; i < n; i++) {
      a[i] = parseInt(toks[ptr++], 10);
      if (a[i] > a[maxIdx]) maxIdx = i;
      if (a[i] < a[minIdx]) minIdx = i;
    }
    const ops = [];
    if (a[maxIdx] === 0 && a[minIdx] === 0) {
      out.push('0');
      continue;
    }
    if (a[maxIdx] >= -a[minIdx]) {
      for (let i = 0; i < n; i++) {
        if (a[i] < 0) ops.push((i + 1) + ' ' + (maxIdx + 1));
      }
      for (let i = 1; i < n; i++) ops.push((i + 1) + ' ' + i);
    } else {
      for (let i = 0; i < n; i++) {
        if (a[i] > 0) ops.push((i + 1) + ' ' + (minIdx + 1));
      }
      for (let i = n - 2; i >= 0; i--) ops.push((i + 1) + ' ' + (i + 2));
    }
    out.push(String(ops.length));
    for (let i = 0; i < ops.length; i++) out.push(ops[i]);
  }
  console.log(out.join('\n'));
}

solve();
