const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

function solve() {
  if (ptr >= tokens.length) return;
  const n = parseInt(tokens[ptr++], 10);
  const m = parseInt(tokens[ptr++], 10);
  const v = new Int32Array(n + 1);
  for (let i = 0; i < n; i++) v[i] = parseInt(tokens[ptr++], 10);
  v[n] = 1000000000;
  v.sort();

  const h = [];
  for (let i = 0; i < m; i++) {
    const x1 = parseInt(tokens[ptr++], 10);
    const x2 = parseInt(tokens[ptr++], 10);
    ptr++;
    if (x1 === 1) h.push(x2);
  }
  h.sort((a, b) => a - b);

  let ans = n + m;
  let j = 0;
  const hLen = h.length;
  for (let k = 0; k <= n; k++) {
    const limit = v[k];
    while (j < hLen && h[j] < limit) j++;
    const cur = k + (hLen - j);
    if (cur < ans) ans = cur;
  }
  console.log(ans);
}

solve();
