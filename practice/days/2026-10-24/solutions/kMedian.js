const fs = require('fs');

function solve() {
  const toks = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (!toks[0]) return;
  let ptr = 0;
  const t = parseInt(toks[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = parseInt(toks[ptr++], 10);
    const k = parseInt(toks[ptr++], 10);
    const arr = new Int32Array(n);
    for (let i = 0; i < n; i++) arr[i] = parseInt(toks[ptr++], 10);
    arr.sort();
    const m = n - k;
    const l = (m - 1) >> 1;
    const r = l + k;
    const uniq = [];
    for (let i = l; i <= r; i++) {
      if (uniq.length === 0 || arr[i] !== uniq[uniq.length - 1]) {
        uniq.push(arr[i]);
      }
    }
    out.push(uniq.join(' '));
  }
  console.log(out.join('\n'));
}

solve();
