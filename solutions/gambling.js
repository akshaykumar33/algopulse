const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const n = parseInt(toks[ptr++], 10);
  const a = new Int32Array(n);
  const b = new Int32Array(n);
  for (let i = 0; i < n; i++) a[i] = parseInt(toks[ptr++], 10);
  for (let i = 0; i < n; i++) b[i] = parseInt(toks[ptr++], 10);
  a.sort();
  b.sort();
  let ia = n - 1;
  let ib = n - 1;
  let sa = 0;
  let sb = 0;
  for (let turn = 0; turn < 2 * n; turn++) {
    const va = ia >= 0 ? a[ia] : -1;
    const vb = ib >= 0 ? b[ib] : -1;
    if ((turn & 1) === 0) {
      if (va >= vb) { sa += va; ia--; }
      else ib--;
    } else {
      if (vb >= va) { sb += vb; ib--; }
      else ia--;
    }
  }
  console.log(sa - sb);
}

solve();
