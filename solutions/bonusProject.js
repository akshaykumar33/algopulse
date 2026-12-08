const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const n = parseInt(toks[ptr++], 10);
  const k = parseInt(toks[ptr++], 10);
  const a = new Int32Array(n);
  const b = new Int32Array(n);
  for (let i = 0; i < n; i++) a[i] = parseInt(toks[ptr++], 10);
  for (let i = 0; i < n; i++) b[i] = parseInt(toks[ptr++], 10);
  const cap = new Float64Array(n);
  for (let i = 0; i < n; i++) cap[i] = Math.floor(a[i] / b[i]);
  const suff = new Float64Array(n + 1);
  for (let i = n - 1; i >= 0; i--) suff[i] = suff[i + 1] + cap[i];
  const ans = new Array(n).fill(0);
  if (suff[0] >= k) {
    let rem = k;
    for (let i = 0; i < n; i++) {
      const need = Math.max(0, rem - suff[i + 1]);
      const take = Math.min(cap[i], need);
      ans[i] = take;
      rem -= take;
    }
  }
  console.log(ans.join(' '));
}

solve();
