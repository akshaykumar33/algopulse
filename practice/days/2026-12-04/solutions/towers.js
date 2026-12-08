const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const n = parseInt(toks[ptr++], 10);
  const k = parseInt(toks[ptr++], 10);
  const a = new Int32Array(n);
  for (let i = 0; i < n; i++) a[i] = parseInt(toks[ptr++], 10);
  const ops = [];
  if (n > 1) {
    for (let step = 0; step < k; step++) {
      let mx = 0;
      let mn = 0;
      for (let i = 1; i < n; i++) {
        if (a[i] > a[mx]) mx = i;
        if (a[i] < a[mn]) mn = i;
      }
      if (a[mx] - a[mn] <= 1) break;
      a[mx]--;
      a[mn]++;
      ops.push((mx + 1) + ' ' + (mn + 1));
    }
  }
  let mxVal = a[0];
  let mnVal = a[0];
  for (let i = 1; i < n; i++) {
    if (a[i] > mxVal) mxVal = a[i];
    if (a[i] < mnVal) mnVal = a[i];
  }
  const out = [(mxVal - mnVal) + ' ' + ops.length];
  for (let i = 0; i < ops.length; i++) out.push(ops[i]);
  console.log(out.join('\n'));
}

solve();
